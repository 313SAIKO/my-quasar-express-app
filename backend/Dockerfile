# Stage 1: Build (ติดตั้ง dependencies)
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci --omit=dev

COPY . .

# Stage 2: Production
FROM node:24-alpine

WORKDIR /app

COPY --from=builder /app /app

# สร้าง logs dir
RUN mkdir -p logs

# Healthcheck: เช็คว่า server พร้อมรับ request
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1:3000/api/health || exit 1

EXPOSE 3000

CMD ["node", "server.js"]
