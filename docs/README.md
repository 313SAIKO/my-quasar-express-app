# เอกสารแล็บ

| แล็บ | เนื้อหา |
| --- | --- |
| Lab 1.1 | สร้าง Quasar frontend, Git workflow, Dockerfile multi-stage, Docker Compose บริการเดียว |
| Lab 1.2 | เพิ่ม Express API, เชื่อม frontend กับ backend, network + volume + healthcheck ใน Compose |

ผู้ทำแล็บ: **6704101313 คัมภีร์  ชัยนรานนท์**

## โครงสร้างโปรเจกต์

```text
my-quasar-express-app/
├── .gitignore
├── docker-compose.yml
├── frontend/          ← Quasar SPA เสิร์ฟด้วย Nginx
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── nginx.conf     ← proxy /api ไปหา service backend
│   ├── .env.example
│   └── src/
├── backend/           ← Express API
│   ├── Dockerfile
│   ├── .dockerignore
│   ├── package.json
│   ├── server.js
│   └── logs/          ← ผูกกับ volume
└── docs/
```

## API

| Method | Path | ใช้ทำอะไร |
| --- | --- | --- |
| GET | `/api/demo` | คืนข้อมูล Advanced Git Workflow / Advanced Docker พร้อมชื่อและรหัสนักศึกษา และเขียน `logs/access.log` |
| GET | `/api/health` | ใช้โดย healthcheck ของ Docker ไม่เขียน log |

## วิธี API URL ทำงาน

- **Dev** — `frontend/.env` ตั้ง `VITE_API_URL=http://localhost:3000` แล้ว axios ยิงตรงไปที่ backend ที่รันแยก
- **Docker** — ไม่มี `.env` ใน image (ถูก `.dockerignore` กันไว้) ทำให้ `VITE_API_URL` ว่าง axios จึงยิงเป็น path สัมพัทธ์ `/api/demo` ไปที่ Nginx แล้ว Nginx proxy ต่อไปที่ `http://backend:3000` ผ่าน network `app-network`

เหตุผล: Vite ฝังค่า env ตอน build ดังนั้นการตั้ง `environment:` ให้ container ของ frontend หลัง build เสร็จจะไม่มีผล และชื่อ `backend` ก็ resolve ได้แค่ภายใน network ของ Docker ไม่ใช่ใน browser ของผู้ใช้

## รัน

```sh
docker compose up -d --build
docker compose ps
docker compose logs backend
docker compose down
```

เปิด http://localhost:8080
