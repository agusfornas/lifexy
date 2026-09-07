/* ===================== LXY_PERMISOS =====================
 * Pide de una sola vez todo lo que el telefono puede darnos.
 *
 * Ojo con iOS: la ubicacion se puede pedir sola al abrir, pero el movimiento
 * (DeviceMotion) y las notificaciones EXIGEN que la llamada salga de un toque
 * del usuario. Si se piden fuera de ese gesto, el navegador las rechaza sin
 * mostrar nada. Por eso pedirTodo() tiene que llamarse desde un handler de
 * toque, y las que necesitan gesto van primero y sin await por delante: una
 * espera intermedia rompe el permiso de gesto.
 *
 * Lo que queda registrado en lxy_permisos es el resultado de cada una, para
 * poder mostrar despues que estamos midiendo de verdad y que no.
 * ======================================================= */
(function(){
  'use strict';

  var K = 'lxy_permisos';

  function estado(){
    try{ return JSON.parse(localStorage.getItem(K) || '{}'); }catch(e){ return {}; }
  }
  function guardar(k, v){
    try{
      var e = estado();
      e[k] = v;
      e.ts = Date.now();
      localStorage.setItem(K, JSON.stringify(e));
    }catch(err){}
  }

  // ---------- movimiento ----------
  // En iOS 13+ hay que pedirlo explicitamente. En Android y escritorio no
  // existe requestPermission y los eventos llegan directamente.
  function pedirMovimiento(){
    try{
      if(typeof DeviceMotionEvent === 'undefined'){ guardar('movimiento','no_disponible'); return Promise.resolve(false); }
      if(typeof DeviceMotionEvent.requestPermission !== 'function'){ guardar('movimiento','concedido'); return Promise.resolve(true); }
      return DeviceMotionEvent.requestPermission().then(function(r){
        guardar('movimiento', r === 'granted' ? 'concedido' : 'denegado');
        return r === 'granted';
      }).catch(function(){ guardar('movimiento','denegado'); return false; });
    }catch(e){ guardar('movimiento','denegado'); return Promise.resolve(false); }
  }

  function pedirOrientacion(){
    try{
      if(typeof DeviceOrientationEvent === 'undefined'){ return Promise.resolve(false); }
      if(typeof DeviceOrientationEvent.requestPermission !== 'function'){ guardar('orientacion','concedido'); return Promise.resolve(true); }
      return DeviceOrientationEvent.requestPermission().then(function(r){
        guardar('orientacion', r === 'granted' ? 'concedido' : 'denegado');
        return r === 'granted';
      }).catch(function(){ guardar('orientacion','denegado'); return false; });
    }catch(e){ return Promise.resolve(false); }
  }

  // ---------- notificaciones ----------
  // En iOS solo funcionan si la app esta instalada en la pantalla de inicio.
  // Pedirlas desde Safari suelto no sirve de nada, asi que ni molestamos.
  function instalada(){
    return window.matchMedia('(display-mode: standalone)').matches || window.navigator.standalone === true;
  }
  function pedirNotificaciones(){
    try{
      if(typeof Notification === 'undefined'){ guardar('notificaciones','no_disponible'); return Promise.resolve(false); }
      var esIOS = /iPad|iPhone|iPod/.test(navigator.userAgent);
      if(esIOS && !instalada()){ guardar('notificaciones','requiere_instalar'); return Promise.resolve(false); }
      if(Notification.permission === 'granted'){ guardar('notificaciones','concedido'); return Promise.resolve(true); }
      if(Notification.permission === 'denied'){ guardar('notificaciones','denegado'); return Promise.resolve(false); }
      return Notification.requestPermission().then(function(r){
        guardar('notificaciones', r === 'granted' ? 'concedido' : 'denegado');
        return r === 'granted';
      }).catch(function(){ return false; });
    }catch(e){ return Promise.resolve(false); }
  }

  // ---------- ubicacion ----------
  function pedirUbicacion(){
    return new Promise(function(res){
      if(!navigator.geolocation){ guardar('ubicacion','no_disponible'); return res(false); }
      navigator.geolocation.getCurrentPosition(function(p){
        guardar('ubicacion','concedido');
        if(window.LXY_SENSORS && window.LXY_SENSORS.setLocation){
          window.LXY_SENSORS.setLocation(p.coords.latitude, p.coords.longitude);
        }
        try{
          localStorage.setItem('lxy_geo', JSON.stringify({
            lat: p.coords.latitude, lon: p.coords.longitude, ts: Date.now()
          }));
        }catch(e){}
        res(true);
      }, function(){
        guardar('ubicacion','denegado');
        res(false);
      }, { timeout: 8000, maximumAge: 600000, enableHighAccuracy: false });
    });
  }

  /* Se llama DESDE un toque. Las dos que necesitan gesto salen primero y en
     el mismo turno; la ubicacion va despues porque no lo necesita. */
  function pedirTodo(){
    var m = pedirMovimiento();
    var o = pedirOrientacion();
    var n = pedirNotificaciones();
    return Promise.all([m, o, n]).then(function(r){
      return pedirUbicacion().then(function(u){
        return { movimiento:r[0], orientacion:r[1], notificaciones:r[2], ubicacion:u };
      });
    });
  }

  /* ---------- interruptor de fuentes ----------
   * El navegador no deja revocar un permiso por codigo: una vez que dijiste
   * que si, el sistema sigue diciendo que si. Asi que "apagar" una fuente
   * aqui significa que LifeXY deja de usarla, y eso lo tenemos que honrar
   * nosotros en cada punto de lectura. Es una promesa que cumple la app, no
   * el sistema operativo, y por eso vive en un solo lugar.
   *
   * Encendido = intentamos leerla (pidiendo el permiso si hace falta).
   * Apagado   = no la leemos, aunque el permiso siga concedido.
   */
  var K_FUENTES = 'lxy_fuentes';
  var POR_DEFECTO = { ubicacion:true, movimiento:true, notificaciones:true, genetica:true };

  function fuentes(){
    var g = {};
    try{ g = JSON.parse(localStorage.getItem(K_FUENTES) || '{}'); }catch(e){}
    var out = {};
    for(var k in POR_DEFECTO) out[k] = (k in g) ? !!g[k] : POR_DEFECTO[k];
    return out;
  }
  function fuente(k){ return !!fuentes()[k]; }

  /* Encender pide el permiso de verdad y devuelve si quedo utilizable.
     Si el sistema lo niega, la fuente queda apagada: mostrar el interruptor
     encendido cuando el dato no puede llegar seria mentir. */
  function setFuente(k, on){
    function persistir(v){
      try{
        var g = {};
        try{ g = JSON.parse(localStorage.getItem(K_FUENTES) || '{}'); }catch(e){}
        g[k] = !!v;
        localStorage.setItem(K_FUENTES, JSON.stringify(g));
      }catch(e){}
      return !!v;
    }
    if(!on) return Promise.resolve(persistir(false));

    var pedir = k === 'ubicacion'      ? pedirUbicacion() :
                k === 'notificaciones' ? pedirNotificaciones() :
                k === 'movimiento'     ? Promise.all([pedirMovimiento(), pedirOrientacion()])
                                          .then(function(r){ return r[0] || r[1]; }) :
                Promise.resolve(true);   // genetica no depende del sistema
    return pedir.then(function(ok){ return persistir(ok); })
                .catch(function(){ return persistir(false); });
  }

  window.LXY_PERMISOS = {
    pedirTodo: pedirTodo,
    pedirMovimiento: pedirMovimiento,
    pedirOrientacion: pedirOrientacion,
    pedirUbicacion: pedirUbicacion,
    pedirNotificaciones: pedirNotificaciones,
    estado: estado,
    instalada: instalada,
    fuentes: fuentes,
    fuente: fuente,
    setFuente: setFuente
  };
})();
