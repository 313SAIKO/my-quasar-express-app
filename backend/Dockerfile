# Stage 1: Build (generate Prisma client และ compile TypeScript)
FROM node:24-alpine AS builder

WORKDIR /app

COPY package*.json ./
RUN npm ci

COPY . .
# generate ไม่ได้ต่อฐานข้อมูล แต่ prisma.config.ts ต้องมีค่านี้ จึงใส่ค่าหลอกเฉพาะคำสั่งนี้
RUN DATABASE_URL=postgresql://build:build@localhost:5432/build npx prisma generate \
  && npm run build \
  && npm prune --omit=dev

# Stage 2: Production
FROM node:24-alpine

WORKDIR /app

COPY --from=builder /app/package.json ./
COPY --from=builder /app/node_modules ./node_modules
COPY --from=builder /app/dist ./dist

# สร้าง logs dir
RUN mkdir -p logs

# Healthcheck: เช็คว่า server พร้อมรับ request
HEALTHCHECK --interval=30s --timeout=10s --start-period=5s --retries=3 \
  CMD wget --quiet --tries=1 --spider http://127.0.0.1:3000/api/health || exit 1

EXPOSE 3000

CMD ["node", "dist/server.js"]
