FROM node:lts-alpine AS builder

# Cria o diretório principal
WORKDIR /app
# Copia as dependências
COPY package.json package-lock.json ./
# Instala as dependências de produção para aproveitar o cache
RUN npm ci --only=production

COPY . .

# Instala as dependências do projeto
RUN npm install
RUN npx prisma generate
RUN npm run build

RUN npm prune --production
FROM node:lts-alpine AS production

WORKDIR /app

COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist
COPY --from=builder /app/package.json ./package.json

ENV NODE_ENV=production
ENV PORT=3000

EXPOSE ${PORT}

CMD ["node", "dist/main.js"]