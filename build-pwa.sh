#!/bin/sh
# Arma dist/ con lo que va publicado, y nada mas.
#
# Queda afuera a proposito: LifeXY_Lab.html (herramienta interna) y los
# standalone Perfil.html y Mapa.html, que ya viven adentro del SPA del Home.
#
# Uso:  sh build-pwa.sh
# Despues: arrastrar la carpeta dist/ a app.netlify.com/drop

set -e
cd "$(dirname "$0")"

rm -rf dist
mkdir -p dist/icons

cp Pantallas/index.html            dist/
cp Pantallas/Home.html             dist/
cp Pantallas/Onboarding.html       dist/
cp Pantallas/manifest.webmanifest  dist/
cp Pantallas/sw.js                 dist/
cp Pantallas/lxy-cloud.js          dist/
cp Pantallas/lxy-permisos.js       dist/
cp Pantallas/icons/*.png           dist/icons/

echo "dist/ lista:"
find dist -type f | sort | sed 's/^/  /'
echo
echo "Total: $(du -sh dist | cut -f1)"
echo "MD5 Home.html: $(md5 -q dist/Home.html)"

# Para publicar:  sh build-pwa.sh && sh deploy.sh
