# Imagen de la web de Píntega Conf: nginx sin privilegios (no corre como root) sirviendo archivos
# estáticos en el puerto 8080. El HTTPS lo pone el proxy o el hosting que haya delante.
#
#   docker build -t pintegaconf-web .
#   docker run --rm -p 8080:8080 pintegaconf-web      → http://localhost:8080
#
# Se publica la WEB COMPLETA (Astro, web/site), desde el 14-12-2026. La temporal ("en obras") sigue en
# web/temporal/: para volver a ella, quitar la etapa de Node y copiar web/temporal/ en vez de dist/.
# Versiones fijadas por hash; Dependabot las actualiza (.github/dependabot.yml).

# 1) Compilar la web con Node 24. Al compilar, Astro descarga las fuentes de Google (luego se sirven
#    desde nuestro dominio): el servidor que construye la imagen necesita salida a internet.
FROM node:26.15.1-alpine@sha256:5f34ae846dc28d3666d2929d94301a3cf79ca946c36f467525ee869dfb171e33 AS web
WORKDIR /site
# Primero solo las dependencias (con el .npmrc: sin scripts de instalación), para aprovechar la caché
COPY web/site/package.json web/site/package-lock.json web/site/.npmrc ./
RUN npm ci --no-audit
COPY web/site/ ./
# Sin `astro check` (lo pasa la CI en cada PR): solo genera dist/. _headers es para Netlify/Cloudflare;
# aquí las cabeceras las pone web/nginx.conf
RUN npx astro build && rm dist/_headers

# 2) Servirla
FROM nginxinc/nginx-unprivileged:1.31.6-alpine@sha256:b9241c6e7b8e9a862f129d8d4199ab64b10390949a78bdd5603379b32c844083

COPY web/nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=web /site/dist/ /usr/share/nginx/html/
# Ediciones anteriores (Lareira Conf 2025 y 2026), copias estáticas: ver web/tools/archivar-lareira.sh
COPY web/ediciones/ /usr/share/nginx/html/ediciones/
