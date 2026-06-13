#!/bin/bash
# Script de déploiement OCT Site Front - serveur 172.20.200.11
# Exécuter en tant que oct@172.20.200.11

set -e

APP_DIR="/home/oct/oct_site_front"
REPO="https://github.com/medtouijer/oct_site_front.git"

if [ -d "$APP_DIR" ]; then
  echo "==> Mise à jour du code..."
  cd "$APP_DIR"
  git pull origin master
else
  echo "==> Clonage du repo..."
  git clone "$REPO" "$APP_DIR"
  cd "$APP_DIR"
fi

echo "==> Création du .env.local..."
cat > .env.local <<'ENVEOF'
NEXT_PUBLIC_GRAPHQL_URL=http://172.20.200.10/graphql
ENVEOF

echo "==> Installation des dépendances..."
npm install

echo "==> Build Next.js..."
npm run build

echo "==> Configuration PM2..."
if pm2 list | grep -q "oct_site_front"; then
  pm2 restart oct_site_front
else
  pm2 start npm --name "oct_site_front" -- start -- -p 3001
  pm2 save
fi

echo "==> Déploiement terminé ! Accessible sur http://172.20.200.11:3001"
