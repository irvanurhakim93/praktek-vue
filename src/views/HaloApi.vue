<template>
    <div>
      <h1>Data dari Backend:</h1>
      <p>{{ message }}</p>
    </div>
  </template>
  
  <script setup>
  import { ref, onMounted } from 'vue'
  import axios from 'axios'
  
  const message = ref('Memuat...')
  
  onMounted(async () => {
    try {
      const response = await axios.get('http://127.0.0.1:8004/halo')
      message.value = response.data // atau response.data.message jika berbentuk objek
    } catch (error) {
      console.error(error)
      message.value = 'Gagal mengambil data dari backend'
    }
  })
  </script>
  