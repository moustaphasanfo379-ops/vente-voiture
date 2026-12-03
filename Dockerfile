# 1. Image de base : nginx (serveur web léger), version alpine = très petite
FROM nginx:alpine

# 2. Copie les fichiers du site dans le dossier servi par nginx
COPY index.html voitures.html style.css script.js /usr/share/nginx/html/

# 3. Le site écoute sur le port 80 dans le conteneur
EXPOSE 80

# nginx démarre tout seul : pas besoin de CMD
