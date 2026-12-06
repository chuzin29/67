#!/bin/sh
# Copia el sitio estático a app/www (lo que empaqueta la app). Ejecutar desde la carpeta app/.
set -e
rm -rf www && mkdir -p www
cp ../index.html ../manifest.webmanifest ../sw.js ../cheuscita.webp ../cheuscita.png www/ 2>/dev/null || true
cp -r ../assets www/assets
echo "Sitio copiado a app/www"
