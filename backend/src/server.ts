import 'dotenv/config'
import express, { type NextFunction, type Request, type Response } from 'express'
import cors from 'cors'
import helmet from 'helmet'
import morgan from 'morgan'
import fs from 'fs'
import path from 'path'
import taskRoutes from './routes/task.routes'

const app = express()
const PORT = process.env.PORT || 3000

// ข้อมูลนักศึกษาเจ้าของแล็บนี้
const STUDENT = {
  id: '6704101313',
  name: 'คัมภีร์  ชัยนรานนท์',
}

// Middleware
app.use(cors()) // อนุญาต cross-origin จาก frontend
app.use(helmet())
app.use(morgan('dev'))
app.use(express.json())

// สร้างโฟลเดอร์ logs ถ้ายังไม่มี (สำหรับ volume demo)
const logsDir = path.join(__dirname, '../logs')
if (!fs.existsSync(logsDir)) {
  fs.mkdirSync(logsDir, { recursive: true })
}

// Healthcheck แยกออกมา เพื่อไม่ให้ probe ทุก 30 วินาทีเขียน access.log รัวไปเรื่อย ๆ
app.get('/api/health', (req, res) => {
  res.json({ status: 'ok', uptime: process.uptime() })
})

// Endpoint demo: Return Git + Docker info และ log request
app.get('/api/demo', (req, res) => {
  const logMessage = `Request at ${new Date().toISOString()}: ${req.ip}\n`
  fs.appendFileSync(path.join(logsDir, 'access.log'), logMessage)
  res.json({
    student: STUDENT,
    git: {
      title: 'Advanced Git Workflow',
      detail: `ใช้ feature branch และตรวจการเปลี่ยนแปลงผ่าน Pull Request โดย ${STUDENT.name}`,
    },
    docker: {
      title: 'Advanced Docker',
      detail: `ใช้ healthcheck, network และ volume เพื่อรันหลายบริการด้วย Compose รหัสนักศึกษา ${STUDENT.id}`,
    },
  })
})

// Health check root
app.get('/', (_req, res) => {
  res.json({
    message: 'API พร้อมใช้งาน (Supabase + Prisma + Quasar Frontend)',
    timestamp: new Date().toISOString(),
  })
})

// Task API (Lab 2.1)
app.use('/api/tasks', taskRoutes)

// 404 handler
app.use((req, res) => {
  res.status(404).json({ message: 'ไม่พบเส้นทาง', path: req.originalUrl })
})

// Error handling
app.use((err: Error, _req: Request, res: Response, _next: NextFunction) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(PORT, () => {
  console.log(`Server running on http://localhost:${PORT}`)
})
