<template>
  <q-page padding>
    <h1 class="text-h4 q-mb-md">Advanced Full-Stack Demo (Quasar + Express)</h1>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <h2 class="text-h6 q-my-none">Git Workflow</h2>
      </q-card-section>

      <q-list separator>
        <q-item v-for="(step, index) in gitSteps" :key="step.title">
          <q-item-section avatar>
            <q-badge color="primary">{{ index + 1 }}</q-badge>
          </q-item-section>
          <q-item-section>
            <q-item-label>{{ step.title }}</q-item-label>
            <q-item-label caption>{{ step.detail }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card>

    <q-card flat bordered class="q-mb-md">
      <q-card-section>
        <h2 class="text-h6 q-my-none">Docker Concepts</h2>
      </q-card-section>

      <q-list separator>
        <q-item v-for="item in dockerItems" :key="item.title">
          <q-item-section>
            <q-item-label>{{ item.title }}</q-item-label>
            <q-item-label caption>{{ item.detail }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>
    </q-card>

    <q-card flat bordered>
      <q-card-section class="row items-center justify-between">
        <h2 class="text-h6 q-my-none">Data from Backend API</h2>
        <q-badge v-if="apiData" color="teal" class="q-pa-sm">
          {{ apiData.student.id }} {{ apiData.student.name }}
        </q-badge>
      </q-card-section>

      <q-card-section v-if="loading" class="row justify-center">
        <q-spinner color="primary" size="2em" />
      </q-card-section>

      <q-card-section v-else-if="error">
        <q-banner dense class="bg-red-1 text-red-9">
          เรียก API ไม่สำเร็จ: {{ error }}
        </q-banner>
      </q-card-section>

      <q-list v-else separator>
        <q-item>
          <q-item-section>
            <q-item-label>{{ apiData.git.title }}</q-item-label>
            <q-item-label caption>{{ apiData.git.detail }}</q-item-label>
          </q-item-section>
        </q-item>
        <q-item>
          <q-item-section>
            <q-item-label>{{ apiData.docker.title }}</q-item-label>
            <q-item-label caption>{{ apiData.docker.detail }}</q-item-label>
          </q-item-section>
        </q-item>
      </q-list>

      <q-card-actions>
        <q-btn color="primary" :loading="loading" @click="fetchData">Refresh Data</q-btn>
      </q-card-actions>
    </q-card>
  </q-page>
</template>

<script setup>
import { ref, onMounted } from 'vue'
import axios from 'axios'

const gitSteps = [
  { title: 'แก้โค้ด', detail: 'แก้หน้าเว็บในไฟล์ src/pages/IndexPage.vue' },
  { title: 'ดูว่าไฟล์ไหนเปลี่ยน', detail: 'ใช้ git status' },
  { title: 'เลือกไฟล์ที่จะบันทึก', detail: 'ใช้ git add เพื่อเตรียมไฟล์สำหรับ commit' },
  { title: 'บันทึกการเปลี่ยนแปลง', detail: 'ใช้ git commit พร้อมข้อความอธิบายสิ่งที่แก้' },
  { title: 'ส่งงานขึ้น GitHub', detail: 'ใช้ git push แล้วเปิด Pull Request เพื่อขอรวมโค้ดเข้า main' },
]

const dockerItems = [
  { title: 'Image', detail: 'ต้นแบบสำหรับสร้าง container เช่น node:24-alpine ที่ใช้ build แล็บนี้' },
  { title: 'Container', detail: 'สภาพแวดล้อมที่สร้างจาก image ตอนนี้ Quasar และ Express รันอยู่คนละ container' },
  { title: 'Volume', detail: 'พื้นที่เก็บข้อมูลถาวร ในแล็บนี้ใช้เก็บ backend/logs/access.log' },
  { title: 'Network', detail: 'เครือข่ายที่ช่วยให้ container ติดต่อกัน frontend เรียก backend ผ่านชื่อ service' },
]

// ใน dev อ่านจาก .env (http://localhost:3000) ส่วนใน Docker ปล่อยว่างไว้
// แล้วให้ Nginx proxy /api ไปหา service backend ผ่าน network ของ Compose
const API_BASE = import.meta.env.VITE_API_URL ?? ''

const apiData = ref(null)
const loading = ref(true)
const error = ref('')

const fetchData = async () => {
  loading.value = true
  error.value = ''
  try {
    const response = await axios.get(`${API_BASE}/api/demo`)
    apiData.value = response.data
  } catch (err) {
    console.error('API Error:', err)
    error.value = err.message
  } finally {
    loading.value = false
  }
}

onMounted(fetchData)
</script>
