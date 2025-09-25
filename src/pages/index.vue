<script setup>
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const clickLogOut = async () => {
  const ok = await auth.logOut()
  if (ok) {
    alert('Успешный выход!')
    window.location.href = '/login'
  } else {
    alert(auth.error || 'Ошибка выхода')
  }
}
</script>

<template>
  <div>
    <h1>hi</h1>
    <button @click="clickLogOut">Log out</button>
  </div>
</template>
