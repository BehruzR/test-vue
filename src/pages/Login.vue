<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const userName = ref<string>('')
const password = ref<string>('')

const handleLogin = async () => {
  if (!userName.value || !password.value) {
    alert('Please enter username and password')
    return
  }

  const ok = await auth.logIn(userName.value, password.value)
  if (ok) {
    alert('Успешный вход!')
    window.location.href = '/'
  } else {
    alert(auth.error || 'Ошибка входа')
  }
}
</script>

<template>
  <div class="page">
    <div class="login">
      <div class="login__info">
        <h1 class="login-title">Welcome back</h1>
        <div class="login__info-details">
          <p class="login__description">Start your website in seconds. Don't have an account?</p>
          <a class="login__sign-up" href="/sign-up">Sign up</a>
        </div>

        <div class="login__actions">
          <div>
            <h3 class="login__actions-title">Username</h3>
            <div class="input-wrapper">
              <q-input class="custom-input" v-model="userName" placeholder="Username" required />
            </div>
          </div>
          <div>
            <h3 class="login__actions-title">Password</h3>
            <q-input
              class="custom-input"
              v-model="password"
              placeholder="Password"
              type="password"
              required
            />
          </div>
          <button @click="handleLogin" class="login__actions-sign-in">Sign in</button>
        </div>
      </div>

      <div class="login__image-wrapper">
        <img class="login__image" src="/images/woman.png" alt="Login Illustration" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.input-wrapper {
  width: 100%;
}

::v-deep(.custom-input input) {
  width: 100%;
  padding: 10px 5px;
  border: 1px solid #ccc;
  border-radius: 4px;
}

.page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: rgb(248, 245, 245);
}

.login-title {
  font-size: 34px;
  font-weight: 600;
  line-height: 150%;
}

.login {
  width: 1024px;
  max-width: 95%;
  height: 500px;
  display: flex;
  justify-content: space-between;
  align-items: start;
  gap: 40px;
  background-color: white;
  border-radius: 8px;
  overflow: hidden;
}

.login__info {
  padding: 40px 0 0 40px;
  width: 100%;
}

.login__info-details {
  margin-top: 8px;
  display: flex;
  gap: 4px;
}

.login__description {
  font-size: 13px;
  color: rgb(196, 191, 191);
}

.login__sign-up {
  font-size: 13px;
  color: rgb(77, 77, 255);
}

.login__actions {
  display: flex;
  flex-direction: column;
  gap: 14px;
}

.login__actions-title {
  font-size: 15px;
  line-height: 150%;
}

.login__actions-sign-in {
  width: 100%;
  background-color: rgb(52, 52, 234);
  padding: 8px;
  border-radius: 4px;
  color: white;
  cursor: pointer;
  outline: none;
  border: none;
  transition: background-color 0.2s ease;
}

.login__actions-sign-in:hover {
  background-color: rgb(40, 40, 200);
}

.login__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.login__image-wrapper {
  width: 827px;
  max-width: 50%;
  height: 100%;
}
</style>
