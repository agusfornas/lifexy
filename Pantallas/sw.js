/* LifeXY — service worker
 *
 * Estrategia deliberada: el HTML va SIEMPRE a la red primero y solo cae al
 * cache si no hay conexion. Un service worker cache-first haria que subir una
 * version nueva no se vea en el telefono hasta vaciar datos del sitio, que es
 * exactamente el problema de cache que ya sufrimos en el visor. Los iconos y
 * las fuentes si van cache-first: no cambian.
 *
 * Al tocar este archivo, subir CACHE_VERSION para que los clientes viejos
 * tiren su cache.
 */
/* ATADO AL BUILD (window.LXY_BUILD en Home.html). Estaba clavado en 'v4'
 * desde hacia varios deploys: como el nombre no cambiaba, el cache nunca se
 * tiraba, y cualquier caida a la red (el sistema recicla la pagina, el
 * telefono pierde señal medio segundo) devolvia el Home.html guardado, que
 * podia ser de tres deploys atras. Eso era ver la app "volver a una version
 * vieja" — con los iconos de la barra viejos incluidos.
 * SUBIRLO EN CADA BUILD, junto con LXY_BUILD. */
var CACHE_VERSION = 'lifexy-Alpha-0.0.3.0';
var SHELL = [
  './',
  './Home.html',
  './Onboarding.html',
  './lxy-cloud.js',
  './lxy-permisos.js',
  './manifest.webmanifest',
  './icons/icon-192.png',
  './icons/icon-512.png',
  './icons/icon-maskable-512.png',
  './icons/apple-touch-icon.png'
];

self.addEventListener('install', function(e){
  e.waitUntil(
    caches.open(CACHE_VERSION).then(function(c){
      // addAll falla entero si un recurso falla; los pedimos sueltos para que
      // un 404 no deje la app sin cache.
      return Promise.all(SHELL.map(function(url){
        return c.add(url).catch(function(){});
      }));
    }).then(function(){ return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function(e){
  e.waitUntil(
    caches.keys().then(function(keys){
      return Promise.all(keys.map(function(k){
        return k === CACHE_VERSION ? null : caches.delete(k);
      }));
    }).then(function(){ return self.clients.claim(); })
  );
});

function isHTML(req){
  return req.mode === 'navigate' ||
         (req.headers.get('accept') || '').indexOf('text/html') !== -1;
}

// Recursos que no cambian entre versiones: se pueden servir del cache sin
// riesgo de mostrar algo viejo.
function isStatic(req){
  var d = req.destination;
  if(d === 'image' || d === 'font' || d === 'style') return true;
  try{
    return /\.(png|jpg|jpeg|gif|svg|webp|ico|woff2?|ttf|otf|eot|css)$/i
      .test(new URL(req.url).pathname);
  }catch(e){ return false; }
}

self.addEventListener('fetch', function(e){
  var req = e.request;
  if(req.method !== 'GET') return;

  // Cache primero SOLO para lo que no cambia: iconos, fuentes, hojas de estilo.
  // Todo lo demas va a la red primero. La regla anterior miraba si era una
  // navegacion, y eso dejaba afuera cualquier pedido de HTML hecho por codigo:
  // volvia del cache y podia estar viejo.
  if(isStatic(req)){
    e.respondWith(
      caches.match(req).then(function(hit){
        if(hit) return hit;
        return fetch(req).then(function(res){
          // Las respuestas opacas (fuentes de otro dominio) tambien sirven cacheadas.
          if(res && (res.ok || res.type === 'opaque')){
            var copy = res.clone();
            caches.open(CACHE_VERSION).then(function(c){ c.put(req, copy); });
          }
          return res;
        }).catch(function(){ return hit; });
      })
    );
    return;
  }

  // Red primero, cache como red de seguridad sin conexion.
  e.respondWith(
    fetch(req).then(function(res){
      if(res && res.ok){
        var copy = res.clone();
        caches.open(CACHE_VERSION).then(function(c){ c.put(req, copy); });
      }
      return res;
    }).catch(function(){
      return caches.match(req).then(function(hit){
        if(hit) return hit;
        // Una navegacion sin conexion y sin copia exacta cae al Home.
        return isHTML(req) ? caches.match('./Home.html') : Response.error();
      });
    })
  );
});
