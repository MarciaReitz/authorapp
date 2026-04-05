#!/bin/bash

# Script de Deploy Automático para Hostinger VPS
# Este script deve ser executado dentro da pasta do projeto no servidor

echo "🚀 Iniciando Deploy..."

# 1. Puxar as últimas alterações (se estiver usando Git)
# git pull origin main

# 2. Instalar dependências
echo "📦 Instalando dependências..."
npm install

# 3. Gerar o build do frontend (Vite)
echo "🏗️ Gerando build do frontend..."
npm run build

# 4. Reiniciar o servidor com PM2
echo "🔄 Reiniciando aplicação com PM2..."
pm2 restart ecosystem.config.cjs || pm2 start ecosystem.config.cjs

# 5. Salvar configuração do PM2 para persistência
pm2 save

echo "✅ Deploy concluído com sucesso!"
