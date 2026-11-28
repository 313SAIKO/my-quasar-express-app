FROM node:24-bookworm-slim AS builder
WORKDIR /app
COPY . .
RUN npm ci --include=optional && npm run build

FROM nginx:stable-alpine
COPY --from=builder /app/dist/spa/ /usr/share/nginx/html/
EXPOSE 80
