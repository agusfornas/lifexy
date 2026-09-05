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
        if(d && d.access_token){ setSession(d); return { ok:true, user:d.user }; }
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

  function pushPerfil(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    return reqAuth('/rest/v1/perfiles?id=eq.' + uid, {
      method: 'PATCH',
      headers: { 'Prefer': 'return=minimal' },
      body: {
        nombre: ls('lxy_user_name'),
        avatar: ls('lxy_avatar'),
        tier: ls('lxy_user_tier') || 'free',
        genoma_estado: ls('lxy_genome_state') || 'none',
        actualizado_en: new Date().toISOString()
      }
    }).then(function(r){ return r.ok; }).catch(function(){ return false; });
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
  /* Se usa al entrar en un telefono nuevo o despues de que iOS limpie el
     almacenamiento. Lo remoto solo pisa lo local cuando lo local esta vacio:
     el dia que estas viviendo ahora vale mas que la copia del servidor. */
  function pull(){
    var uid = userId(); if(!uid) return Promise.resolve(false);
    return Promise.all([
      reqAuth('/rest/v1/perfiles?select=*').then(function(r){ return r.ok ? r.json() : []; }),
      reqAuth('/rest/v1/cristales?select=*&order=creado_en.desc').then(function(r){ return r.ok ? r.json() : []; }),
      reqAuth('/rest/v1/dias?select=*&fecha=eq.' + hoy()).then(function(r){ return r.ok ? r.json() : []; })
    ]).then(function(res){
      var perfil = res[0][0], cristales = res[1], dia = res[2][0];

      if(perfil){
        if(perfil.nombre && !ls('lxy_user_name')) lsSet('lxy_user_name', perfil.nombre);
        if(perfil.avatar && !ls('lxy_avatar'))    lsSet('lxy_avatar', perfil.avatar);
        if(perfil.tier)          lsSet('lxy_user_tier', perfil.tier);
        if(perfil.genoma_estado) lsSet('lxy_genome_state', perfil.genoma_estado);
      }
      if(cristales && cristales.length && !jparse(ls('lxy_cristales'), []).length){
        var locales = cristales.map(function(c){ return c.datos || {}; }).filter(function(c){ return c.id; });
        lsSet('lxy_cristales', JSON.stringify(locales));
        lsSet('lxy_trofeos', String(locales.length));
      }
      if(dia && !ls('lxy_last')){
        lsSet('lxy_last', JSON.stringify({
          date: dia.fecha, done: dia.gestos || [],
          completed: !!dia.completo, crystal: dia.cristal || null
        }));
      }
      return true;
    }).catch(function(){ return false; });
  }

  // ---------- arranque ----------
  // Sincroniza al abrir, al volver a primer plano y al recuperar la red.
  // Nada de esto es urgente, asi que va detras del render.
  function agendar(){
    if(!userId()) return;
    setTimeout(syncNow, 2500);
  }
  window.addEventListener('load', agendar);
  window.addEventListener('online', syncNow);
  document.addEventListener('visibilitychange', function(){
    if(document.visibilityState === 'hidden') syncNow();
  });

  window.LXY_CLOUD = {
    configurada: true,
    sesion: session,
    usuario: userId,
    signUp: signUp,
    signIn: signIn,
    signOut: signOut,
    sync: syncNow,
    pull: pull,
    refresh: refresh
  };
})();
