# Imagem base leve
FROM node:20-alpine

# Diretório de trabalho
WORKDIR /app

# Copia manifestos primeiro (melhor cache)
COPY package*.json ./

# Instala dependências de produção
RUN npm ci --omit=dev

# Copia o restante do código
COPY . .

# Porta padrão (GKE vai usar PORT via env)
ENV PORT=3000
EXPOSE 3000

# Healthcheck (ajuda no deploy depois)
HEALTHCHECK --interval=30s --timeout=3s --start-period=10s --retries=3 \
  CMD wget -qO- http://127.0.0.1:${PORT}/healthz || exit 1

# Segurança: roda como usuário não-root
RUN addgroup -S app && adduser -S app -G app
USER app

# Start
CMD ["node", "server.js"]
