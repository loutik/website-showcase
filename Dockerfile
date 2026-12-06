# --- Compilation du site Astro ---
FROM node:26-alpine3.25 AS builder

WORKDIR /app

# Copie uniquement les manifests pour optimiser le cache Docker
COPY package.json package-lock.json ./

# Installation stricte et reproductible des dépendances depuis le lockfile
RUN npm ci

# Copie du reste du code source et génération du site statique dans /app/dist
COPY . .
RUN npm run build

# --- Production ---
# Image nginx : https://hub.docker.com/_/nginx
FROM nginx:1.31.10-alpine-slim

# Configuration pour que NGINX puisse tourner sans être root
RUN sed -i 's/^user  nginx;/#user  nginx;/' /etc/nginx/nginx.conf && \
    sed -i 's|/run/nginx.pid|/tmp/nginx.pid|' /etc/nginx/nginx.conf && \
    chown -R 101:101 /var/cache/nginx /var/log/nginx /etc/nginx/conf.d

EXPOSE 8080

# Copie ta configuration personnalisée à la place de celle par défaut
COPY nginx.conf /etc/nginx/conf.d/default.conf

# Copie les fichiers statiques compilés
COPY --from=builder /app/dist /usr/share/nginx/html

USER 101

# Lance Nginx au premier plan pour maintenir le conteneur actif
CMD ["nginx", "-g", "daemon off;"]