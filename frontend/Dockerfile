FROM node:24-bookworm-slim AS builder
WORKDIR /app
# ต้อง COPY ทั้งโปรเจกต์ก่อน npm ci เพราะ postinstall ของ Quasar
# เรียก `quasar prepare` ซึ่งต้องเห็น quasar.config.js และ src/
COPY . .
RUN npm ci --include=optional && npm run build

FROM nginx:stable-alpine
COPY nginx.conf /etc/nginx/conf.d/default.conf
COPY --from=builder /app/dist/spa/ /usr/share/nginx/html/
EXPOSE 80
HEALTHCHECK --interval=30s --timeout=5s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1/ || exit 1
