/* ===================== LXY_CLOUD =====================
 * Capa de cuenta y sincronizacion contra Supabase.
 *
 * Principio de diseno, y no es negociable: la app funciona igual sin cuenta y
 * sin conexion. localStorage sigue mandando; la nube es un espejo que se pone
 * al dia cuando puede. Ninguna llamada de aqui bloquea la interfaz ni rompe
 * nada si falla: si no hay red, no pasa nada y se reintenta despues.
 *
 * Esto resuelve un riesgo concreto del PWA: iOS borra el almacenamiento local
 * de las apps que no se usan por un tiempo. Con cuenta, los datos vuelven.
 *
 * Sin dependencias: la API de Supabase es HTTP, no hace falta su libreria.
 * ===================================================== */
(function(){
  'use strict';

  var BASE = 'https://yeuckosovtvrhtqgcywl.supabase.co';
  /* La clave anon esta pensada para vivir en el cliente: es publica por diseno.
     Lo que protege los datos es RLS en la base, donde cada fila esta atada a
     auth.uid(). La clave service_role, esa si secreta, no aparece por aqui. */
  var ANON = 'eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlldWNrb3NvdnR2cmh0cWdjeXdsIiwicm9sZSI6ImFub24iLCJpYXQiOjE3ODg2MzY0NTMsImV4cCI6MjEwNDIxMjQ1M30.tqvtKJwhvBM1PDuTtyx7a426llhqs3NQ6KdqQ2j4OAU';

  var K_SESSION = 'lxy_session';
  var K_OPENS_HI = 'lxy_opens_subidos';   // marca de agua de aperturas ya subidas

  // ---------- utilidades ----------
  function ls(k){ try{ return localStorage.getItem(k); }catch(e){ return null; } }
  function lsSet(k,v){ try{ localStorage.setItem(k,v); }catch(e){} }
  function lsDel(k){ try{ localStorage.removeItem(k); }catch(e){} }
  function jparse(s, d){ try{ return s ? JSON.parse(s) : d; }catch(e){ return d; } }

  function session(){ return jparse(ls(K_SESSION), null); }
  function setSession(s){ s ? lsSet(K_SESSION, JSON.stringify(s)) : lsDel(K_SESSION); }
  function userId(){ var s = session(); return s && s.user && s.user.id; }

  /* El onboarding guarda la fecha como dd/mm/aaaa porque son tres campos
     sueltos en pantalla. Postgres quiere aaaa-mm-dd. Traducimos en el borde,
     que es el unico lugar donde el formato importa. */
  function dobAISO(v){
    var m = /^(\d{1,2})\/(\d{1,2})\/(\d{4})$/.exec(String(v || '').trim());
    if(!m) return null;
    var d = +m[1], mes = +m[2], anio = +m[3];
    /* Que el patron calce no alcanza: los tres campos del onboarding son
       numericos sueltos y aceptan 32/13/1990. Postgres rechazaria esa fecha,
       y como el perfil sube en un unico PATCH, una fecha imposible tiraba
       abajo la subida entera sin decir nada. Ante la duda no mandamos la
       columna: perder un dato es mejor que perderlos todos. */
    if(mes < 1 || mes > 12 || d < 1 || d > 31 || anio < 1900) return null;
    var prueba = new Date(Date.UTC(anio, mes - 1, d));
    if(prueba.getUTCFullYear() !== anio || prueba.getUTCMonth() !== mes - 1 ||
       prueba.getUTCDate() !== d) return null;   // 31 de febrero y compania
    return m[3] + '-' + m[2].padStart(2,'0') + '-' + m[1].padStart(2,'0');
  }
  function dobDesdeISO(v){
    var m = /^(\d{4})-(\d{2})-(\d{2})/.exec(String(v || '').trim());
    return m ? (m[3] + '/' + m[2] + '/' + m[1]) : '';
  }

  function hoy(){
    var d = new Date();
    return d.getFullYear()+'-'+String(d.getMonth()+1).padStart(2,'0')+'-'+String(d.getDate()).padStart(2,'0');
  }

  // ---------- HTTP ----------
  function req(path, opts){
    opts = opts || {};
    var h = opts.headers || {};
    h['apikey'] = ANON;
    h['Content-Type'] = 'application/json';
    var s = session();
    h['Authorization'] = 'Bearer ' + ((s && s.access_token) || ANON);
    return fetch(BASE + path, {
      method: opts.method || 'GET',
      headers: h,
      body: opts.body ? JSON.stringify(opts.body) : undefined
    });
  }

  // Reintenta una vez despues de renovar el token. Los access_token duran una
  // hora, y la app se abre muchas veces por dia: sin esto la mitad de las
  // sincronizaciones fallarian en silencio.
  function reqAuth(path, opts){
    return req(path, opts).then(function(r){
      if(r.status !== 401) return r;
      return refresh().then(function(ok){
        return ok ? req(path, opts) : r;
      });
    });
  }

  function refresh(){
    var s = session();
    if(!s || !s.refresh_token) return Promise.resolve(false);
    return fetch(BASE + '/auth/v1/token?grant_type=refresh_token', {
      method: 'POST',
      headers: { 'apikey': ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ refresh_token: s.refresh_token })
    }).then(function(r){ return r.ok ? r.json() : null; })
      .then(function(d){
        if(!d || !d.access_token) return false;
        setSession(d);
        return true;
      }).catch(function(){ return false; });
  }

  // ---------- cuenta ----------
  function signUp(email, password, nombre){
    return fetch(BASE + '/auth/v1/signup', {
      method: 'POST',
      headers: { 'apikey': ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password, data: { nombre: nombre || null } })
    }).then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.access_token){ setSession(d); return { ok:true, user:d.user }; }
        return { ok:false, error: mensajeDeError(d) };
      }).catch(function(){ return { ok:false, error:'sin_conexion' }; });
  }

  function signIn(email, password){
    return fetch(BASE + '/auth/v1/token?grant_type=password', {
      method: 'POST',
      headers: { 'apikey': ANON, 'Content-Type': 'application/json' },
      body: JSON.stringify({ email: email, password: password })
    }).then(function(r){ return r.json(); })
      .then(function(d){
        if(d && d.access_token){
          setSession(d);
          // Que Ajustes tenga el correo real desde el primer segundo, sin
          // esperar al pull.
          if(d.user && d.user.email) lsSet('lxy_user_email', d.user.email);
          return { ok:true, user:d.user };
        }
        return { ok:false, error: mensajeDeError(d) };
      }).catch(function(){ return { ok:false, error:'sin_conexion' }; });
  }

  function signOut(){
    var s = session();
    setSession(null);
    lsDel(K_OPENS_HI);
    if(s && s.access_token){
      req('/auth/v1/logout', { method:'POST' }).catch(function(){});
    }
    return Promise.resolve(true);
  }

  /* Borrado real, no un vaciado de localStorage disfrazado.

     El camino bueno es la edge function eliminar-cuenta: corre con
     service_role del lado del servidor y borra la fila de auth.users, que es
     lo unico que el navegador no puede tocar. Como las cuatro tablas cuelgan
     de auth.users con `on delete cascade`, esa sola baja se lleva perfil,
     dias, cristales y aperturas.

     Si la funcion no esta desplegada o no contesta, no dejamos a la persona
     sin salida: borramos a mano lo que RLS si nos deja (las cuatro tablas, en
     orden hijo -> padre) y cerramos sesion igual. En ese caso queda viva la
     credencial de acceso, y borrarTodo lo dice en su respuesta para que quien
     llame no prometa mas de lo que paso. */
  function borrarTablas(uid){
    var rutas = [
      '/rest/v1/aperturas?usuario=eq.' + uid,
      '/rest/v1/cristales?usuario=eq.' + uid,
      '/rest/v1/dias?usuario=eq.' + uid,
      '/rest/v1/perfiles?id=eq.' + uid
    ];
    function siguiente(i, ok){
      if(i >= rutas.length) return Promise.resolve(ok);
      return reqAuth(rutas[i], { method:'DELETE', headers:{ 'Prefer':'return=minimal' } })
        .then(function(r){ return siguiente(i + 1, ok && r.ok); })
        .catch(function(){ return siguiente(i + 1, false); });
    }
    return siguiente(0, true);
  }

  function borrarTodo(){
    var uid = userId();
    if(!uid) return Promise.resolve({ ok:false, completo:false });

    function cerrar(res){ return signOut().then(function(){ return res; }); }

    return reqAuth('/functions/v1/eliminar-cuenta', { method:'POST', body:{} })
      .then(function(r){
        if(r.ok) return cerrar({ ok:true, completo:true });
        return borrarTablas(uid).then(function(ok){ return cerrar({ ok:ok, completo:false }); });
      })
      .catch(function(){
        return borrarTablas(uid).then(function(ok){ return cerrar({ ok:ok, completo:false }); });
      });
  }

  // Los mensajes de Supabase vienen en ingles; los que el usuario puede llegar
  // a ver los traducimos, el resto cae en uno generico.
  function mensajeDeError(d){
    var m = (d && (d.msg || d.error_description || d.error || d.message)) || '';
    var t = String(m).toLowerCase();
    if(t.indexOf('already registered') >= 0 || t.indexOf('already been registered') >= 0)
      return 'Ese correo ya tiene una cuenta.';
    if(t.indexOf('invalid login') >= 0)
      return 'El correo o la contraseña no coinciden.';
    if(t.indexOf('password') >= 0 && t.indexOf('least') >= 0)
      return 'La contraseña necesita al menos 6 caracteres.';
    if(t.indexOf('is invalid') >= 0 || t.indexOf('valid email') >= 0)
      return 'Ese correo no parece válido.';
    return m || 'No pudimos completar el paso. Intenta de nuevo.';
  }

  // ---------- subir ----------
  function upsert(tabla, filas){
    if(!filas || !filas.length) return Promise.resolve(true);
    return reqAuth('/rest/v1/' + tabla, {
      method: 'POST',
      headers: { 'Prefer': 'resolution=merge-duplicates,return=minimal' },
      body: filas
    }).then(function(r){ return r.ok; }).catch(function(){ return false; });
  }

  /* El perfil sube en un unico PATCH, y Postgres rechaza el PATCH ENTERO si una
     sola columna no existe (42703). O sea: una migracion sin aplicar no rompia
     la foto, rompia la sincronizacion completa del perfil — nombre, plan y
     fecha incluidos — y en silencio, porque el .catch se lo tragaba.

     Ahora, si la base dice que no conoce una columna, la sacamos del cuerpo y
     reintentamos. La app queda al dia con lo que la base si tiene y se completa
     sola el dia que la migracion corra, sin necesitar una version nueva del
     cliente. Mismo criterio que la fecha de nacimiento: perder un dato es mejor
     que perderlos todos. */
  var COLUMNA_FALTANTE = /column\s+"?(?:\w+\.)?(\w+)"?\s+does not exist/i;

  function pushPerfil(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    var cuerpo = {
      nombre: ls('lxy_user_name'),
      avatar: ls('lxy_avatar'),
      foto: ls('lxy_foto'),
      goco_nombre: ls('lxy_goco_name'),
      fecha_nacimiento: dobAISO(ls('lxy_user_dob')),
      tier: ls('lxy_user_tier') || 'free',
      genoma_estado: ls('lxy_genome_state') || 'none',
      actualizado_en: new Date().toISOString()
    };

    // Un intento por columna que pueda faltar, y ni uno mas: si el 400 es por
    // otra cosa, no tiene sentido seguir mandando el mismo cuerpo.
    function intentar(restantes){
      return reqAuth('/rest/v1/perfiles?id=eq.' + uid, {
        method: 'PATCH',
        headers: { 'Prefer': 'return=minimal' },
        body: cuerpo
      }).then(function(r){
        if(r.ok) return true;
        if(r.status !== 400 || restantes <= 0) return false;
        return r.json().then(function(d){
          var m = COLUMNA_FALTANTE.exec((d && d.message) || '');
          var col = m && m[1];
          if(!col || !(col in cuerpo)) return false;
          delete cuerpo[col];
          return intentar(restantes - 1);
        }).catch(function(){ return false; });
      }).catch(function(){ return false; });
    }
    return intentar(Object.keys(cuerpo).length);
  }

  function pushDia(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    var last = jparse(ls('lxy_last'), null);
    if(!last || !last.date) return Promise.resolve(true);
    return upsert('dias', [{
      usuario: uid,
      fecha: last.date,
      gestos: last.done || [],
      completo: !!last.completed,
      cristal: last.crystal || null,
      actualizado_en: new Date().toISOString()
    }]);
  }

  function pushCristales(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    var arr = jparse(ls('lxy_cristales'), []);
    if(!arr.length) return Promise.resolve(true);
    return upsert('cristales', arr.map(function(c){
      return {
        id: c.id, usuario: uid, tipo: c.kind || 'dia_completo',
        grupo: c.group || null, titulo: c.title || null,
        dia: c.day || null, semilla: c.seed || null, datos: c
      };
    }));
  }

  // Solo las aperturas nuevas: subir las 400 en cada sincronizacion seria
  // tirar datos a la red sin motivo.
  function pushAperturas(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    var opens = jparse(ls('lxy_opens'), []);
    if(!opens.length) return Promise.resolve(true);
    var hi = parseInt(ls(K_OPENS_HI) || '0', 10);
    var vistas = {};
    var nuevas = opens.filter(function(t){
      if(t <= hi || vistas[t]) return false;
      vistas[t] = 1;
      return true;
    });
    if(!nuevas.length) return Promise.resolve(true);
    return upsert('aperturas', nuevas.map(function(t){
      return { usuario: uid, momento: new Date(t).toISOString() };
    })).then(function(ok){
      if(ok) lsSet(K_OPENS_HI, String(nuevas[nuevas.length-1]));
      return ok;
    });
  }

  var sincronizando = false;
  function syncNow(){
    if(sincronizando || !userId() || !navigator.onLine) return Promise.resolve(false);
    sincronizando = true;
    return Promise.all([pushPerfil(), pushDia(), pushCristales(), pushAperturas()])
      .then(function(r){ return r.every(Boolean); })
      .catch(function(){ return false; })
      .then(function(v){ sincronizando = false; return v; });
  }

  // ---------- bajar ----------
  /* Antes lo remoto solo escribia cuando lo local estaba VACIO, y ademas nadie
     llamaba a pull() fuera del login. Resultado: marcabas un gesto en el
     telefono y en la tablet no aparecia nunca. Ahora se funden.

     La regla de fusion es asimetrica a proposito: un gesto hecho en cualquier
     dispositivo esta hecho, pero nada se des-completa por sincronizar. Si los
     dos lados discrepan gana el que dice "si". El unico dato que se puede
     perder asi es un des-marcado, y eso es preferible a que la app te borre
     algo que hiciste. */
  function mergeDia(dia){
    if(!dia || dia.fecha !== hoy()) return;
    var remoto = {
      date: dia.fecha,
      done: dia.gestos || [],
      completed: !!dia.completo,
      crystal: dia.cristal || null
    };
    var local = jparse(ls('lxy_last'), null);

    if(!local || local.date !== hoy()){ lsSet('lxy_last', JSON.stringify(remoto)); }
    else {
      var n = Math.max((local.done || []).length, remoto.done.length);
      var done = [];
      for(var i = 0; i < n; i++) done[i] = (local.done && local.done[i]) || remoto.done[i] ? 1 : 0;
      local.done = done;
      local.completed = done.length > 0 && done.every(Boolean);
      if(!local.crystal && remoto.crystal) local.crystal = remoto.crystal;
      lsSet('lxy_last', JSON.stringify(local));
    }

    // El Home ya esta pintado: avisarle para que repinte sin recargar.
    if(typeof window.__lxyMergeDia === 'function'){
      try{ window.__lxyMergeDia(jparse(ls('lxy_last'), null)); }catch(e){}
    }
  }

  // Los cristales se funden por id: son inmutables y no se borran solos.
  function mergeCristales(remotos){
    if(!remotos || !remotos.length) return;
    var locales = jparse(ls('lxy_cristales'), []);
    var vistos = {};
    locales.forEach(function(c){ if(c && c.id) vistos[c.id] = 1; });
    var sumados = 0;
    remotos.forEach(function(r){
      var c = r.datos || {};
      if(!c.id || vistos[c.id]) return;
      vistos[c.id] = 1;
      locales.push(c);
      sumados++;
    });
    if(!sumados) return;
    lsSet('lxy_cristales', JSON.stringify(locales));
    lsSet('lxy_trofeos', String(locales.length));
    if(typeof window.__setMapTrophies === 'function'){ try{ window.__setMapTrophies(locales.length); }catch(e){} }
    if(typeof window.__renderVitrine === 'function'){ try{ window.__renderVitrine(); }catch(e){} }
  }

  function pull(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    return Promise.all([
      reqAuth('/rest/v1/perfiles?select=*').then(function(r){ return r.ok ? r.json() : []; }),
      reqAuth('/rest/v1/cristales?select=*&order=creado_en.desc').then(function(r){ return r.ok ? r.json() : []; }),
      reqAuth('/rest/v1/dias?select=*&fecha=eq.' + hoy()).then(function(r){ return r.ok ? r.json() : []; })
    ]).then(function(res){
      var perfil = res[0][0], cristales = res[1], dia = res[2][0];

      /* El perfil SI es autoridad: nombre, avatar, plan y estado del genoma
         pertenecen a la cuenta, no al telefono. Lo local solo los tiene
         porque alguna vez los subio desde aca. */
      /* El correo de la cuenta vive en auth.users, no en perfiles: es el unico
         dato de identidad que el cliente no puede inventarse. */
      var s = session();
      if(s && s.user && s.user.email) lsSet('lxy_user_email', s.user.email);
      if(perfil){
        if(perfil.nombre)        lsSet('lxy_user_name', perfil.nombre);
        if(perfil.avatar)        lsSet('lxy_avatar', perfil.avatar);
        if(perfil.foto)          lsSet('lxy_foto', perfil.foto);
        if(perfil.goco_nombre)   lsSet('lxy_goco_name', perfil.goco_nombre);
        if(perfil.fecha_nacimiento) lsSet('lxy_user_dob', dobDesdeISO(perfil.fecha_nacimiento));
        if(perfil.tier)          lsSet('lxy_user_tier', perfil.tier);
        if(perfil.genoma_estado) lsSet('lxy_genome_state', perfil.genoma_estado);
        if(typeof window.__lxyPerfilActualizado === 'function'){
          try{ window.__lxyPerfilActualizado(); }catch(e){}
        }
      }
      mergeCristales(cristales);
      mergeDia(dia);
      return true;
    }).catch(function(){ return false; });
  }

  // ---------- arranque ----------
  /* Sincronizar es ida Y vuelta. Subimos lo que hicimos aca y bajamos lo que
     se hizo en otro lado; si solo subieramos, el segundo dispositivo se
     quedaria mirando su propia copia para siempre. */
  var bajando = false;
  function pullThrottled(){
    if(bajando || !userId() || !navigator.onLine) return Promise.resolve(false);
    bajando = true;
    return pull().then(function(v){ bajando = false; return v; })
                 .catch(function(){ bajando = false; return false; });
  }

  function sincronizar(){
    return syncNow().then(function(){ return pullThrottled(); });
  }

  function agendar(){
    if(!userId()) return;
    setTimeout(sincronizar, 2500);
  }
  window.addEventListener('load', agendar);
  window.addEventListener('online', sincronizar);
  document.addEventListener('visibilitychange', function(){
    // Al irse: subir lo de esta sesion. Al volver: bajar lo que paso mientras
    // no estabas, que es exactamente el caso de "lo marque en el otro telefono".
    if(document.visibilityState === 'hidden') syncNow();
    else pullThrottled();
  });

  window.LXY_CLOUD = {
    configurada: true,
    sesion: session,
    usuario: userId,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    borrarTodo: borrarTodo,
    sync: syncNow,
    pull: pull,
    sincronizar: sincronizar,
    refresh: refresh
  };
})();
