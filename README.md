# Quasar Lab 1.1

หน้าเว็บ Quasar แสดงขั้นตอนการทำงานด้วย Git และแนวคิด Image, Container, Volume และ Network

## เปิดเว็บบน Windows

เปิด Docker Desktop แล้วดับเบิลคลิก `start-lab.cmd` ในโฟลเดอร์นี้ โปรแกรมจะ build เว็บด้วย Node.js 24 และเปิดหน้าที่ Nginx ให้บริการที่ http://localhost:8080 เมื่อพร้อม

ใช้คำสั่งเหล่านี้จากโฟลเดอร์หลักเพื่อเริ่ม ดูสถานะ และหยุดเว็บตามลำดับ

```sh
docker compose up -d --build --wait
docker compose ps
docker compose down
```

## ทดสอบ Docker โดยตรง

หยุด Compose ด้วย `docker compose down` ก่อน เพื่อให้พอร์ต 8080 ว่าง

```sh
docker build -t my-quasar-frontend ./frontend
docker run --rm -d --name quasar-lab-frontend -p 127.0.0.1:8080:80 my-quasar-frontend
```

เปิด http://localhost:8080 แล้วหยุดด้วย `docker stop quasar-lab-frontend`

## พัฒนาและตรวจประวัติ

หน้าเว็บอยู่ที่ `frontend/src/pages/IndexPage.vue` สำหรับ Windows CMD ที่ใช้ Docker Desktop ให้รันจากโฟลเดอร์หลัก

```cmd
cd frontend
docker run --rm -it -p 127.0.0.1:9000:9000 -e CHOKIDAR_USEPOLLING=true -e CHOKIDAR_INTERVAL=500 -v "%cd%:/app" -v /app/node_modules -w /app node:24-bookworm-slim sh -c "npm ci --include=optional && npm run dev -- --hostname 0.0.0.0 --port 9000"
```

เปิด http://localhost:9000 เพื่อดูการแก้ไขระหว่างพัฒนา ดูประวัติการทำงานด้วย `git log --oneline --graph --all`
