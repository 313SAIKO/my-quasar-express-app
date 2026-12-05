const express = require('express')
const cors = require('cors')
const fs = require('fs')
const path = require('path')
require('dotenv').config()

const app = express()
const PORT = process.env.PORT || 3000

// ข้อมูลนักศึกษาเจ้าของแล็บนี้
const STUDENT = {
  id: '6704101313',
  name: 'คัมภีร์  ชัยนรานนท์',
}

// Middleware
app.use(cors()) // อนุญาต cross-origin จาก frontend
app.use(express.json())

// สร้างโฟลเดอร์ logs ถ้ายังไม่มี (สำหรับ volume demo)
const logsDir = path.join(__dirname, 'logs')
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

// Error handling
app.use((err, req, res, next) => {
  console.error(err.stack)
  res.status(500).send('Something broke!')
})

app.listen(PORT, () => {
  console.log(`Server running on port ${PORT}`)
})
