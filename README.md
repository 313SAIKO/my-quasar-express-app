# Quasar Lab 1.2

Full-stack demo: Quasar SPA เสิร์ฟด้วย Nginx คุยกับ Express API ผ่าน network ของ Docker Compose

ผู้ทำแล็บ: **6704101313 คัมภีร์  ชัยนรานนท์**

## เปิดเว็บบน Windows

เปิด Docker Desktop แล้วดับเบิลคลิก `start-lab.cmd` ในโฟลเดอร์นี้ โปรแกรมจะ build ทั้ง frontend และ backend แล้วเปิดหน้าที่ Nginx ให้บริการที่ http://localhost:8080 เมื่อพร้อม

ใช้คำสั่งเหล่านี้จากโฟลเดอร์หลักเพื่อเริ่ม ดูสถานะ ดู log และหยุดเว็บตามลำดับ

```sh
docker compose up -d --build --wait
docker compose ps
docker compose logs backend
docker compose down
```

สองบริการที่รัน

| Service | พอร์ตบนเครื่อง | หน้าที่ |
| --- | --- | --- |
| `frontend` | 8080 | Nginx เสิร์ฟ Quasar SPA และ proxy `/api` ไปหา `backend` |
| `backend` | 3000 | Express API `/api/demo` และ `/api/health` |

ตรวจว่า API ทำงานผ่าน Nginx จริง

```sh
curl http://localhost:8080/api/demo
```

## พัฒนาแบบ dev mode

รัน backend ก่อน

```sh
cd backend
npm install
npm start
```

แล้วเปิดอีกหน้าต่างรัน frontend โดยคัดลอก `frontend/.env.example` เป็น `frontend/.env` ก่อน (ชี้ไปที่ `http://localhost:3000`)

```sh
cd frontend
npm install
npm run dev
```

เปิด http://localhost:9000 เพื่อดูการแก้ไขระหว่างพัฒนา

## โครงสร้างและรายละเอียดเพิ่มเติม

ดู [docs/README.md](docs/README.md) — มีคำอธิบายว่า API URL ทำงานต่างกันระหว่าง dev กับ Docker เพราะอะไร

ดูประวัติการทำงานด้วย `git log --oneline --graph --all`
