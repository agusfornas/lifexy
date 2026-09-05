#!/bin/sh
# Publica dist/ en https://lifexy.vercel.app
# Requiere el CLI de Vercel ya autenticado (lo esta).
set -e
cd "$(dirname "$0")"
sh build-pwa.sh
vercel deploy dist --prod --yes --project lifexy
echo
echo "Listo: https://lifexy.vercel.app"
