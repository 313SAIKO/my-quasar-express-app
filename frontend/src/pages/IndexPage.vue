<template>
  <q-page padding>
    <h1 class="text-h4 q-mb-md">Version Control + Docker Demo (Quasar)</h1>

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

    <q-card flat bordered>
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
  </q-page>
</template>

<script setup>
const gitSteps = [
  { title: 'แก้โค้ด', detail: 'แก้หน้าเว็บในไฟล์ src/pages/IndexPage.vue' },
  { title: 'ดูว่าไฟล์ไหนเปลี่ยน', detail: 'ใช้ git status' },
  { title: 'เลือกไฟล์ที่จะบันทึก', detail: 'ใช้ git add เพื่อเตรียมไฟล์สำหรับ commit' },
  { title: 'บันทึกการเปลี่ยนแปลง', detail: 'ใช้ git commit พร้อมข้อความอธิบายสิ่งที่แก้' },
  { title: 'ส่งงานขึ้น GitHub', detail: 'ใช้ git push แล้วเปิด Pull Request เพื่อขอรวมโค้ดเข้า main' },
]

const dockerItems = [
  { title: 'Image', detail: 'ต้นแบบสำหรับสร้าง container เช่น node:24-bookworm-slim ที่ใช้รันแล็บนี้' },
  { title: 'Container', detail: 'สภาพแวดล้อมที่สร้างจาก image ตอนนี้ Quasar กำลังรันอยู่ใน container' },
  { title: 'Volume', detail: 'พื้นที่เก็บข้อมูลที่ Docker จัดการ ในแล็บนี้ใช้เก็บ node_modules ฝั่ง Linux' },
  { title: 'Network', detail: 'เครือข่ายที่ช่วยให้ container ติดต่อกัน เช่น frontend เรียก backend' },
]
</script>