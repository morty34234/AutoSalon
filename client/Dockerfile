# server/Dockerfile
FROM node:22-alpine

# Устанавливаем инструменты для сборки better-sqlite3
RUN apk add --no-cache python3 make g++

WORKDIR /app
COPY package*.json ./
RUN npm ci --only=production
COPY . .
EXPOSE 3001
CMD ["node", "index.js"]