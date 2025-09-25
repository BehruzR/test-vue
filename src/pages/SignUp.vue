<script setup lang="ts">
import { ref } from 'vue'
import { useAuthStore } from '@/stores/auth'

const auth = useAuthStore()

const firstName = ref<string>('')
const lastName = ref<string>('')
const userName = ref<string>('')
const password = ref<string>('')

const handleSignUp = async () => {
  if (!firstName.value || !lastName.value || !userName.value || !password.value) {
    alert('Please fill in all fields')
    return
  }

  const ok = await auth.signUp(firstName.value, lastName.value, userName.value, password.value)
  if (ok) {
    alert('Account created successfully!')
    window.location.href = '/login'
  } else {
    alert(auth.error || 'Registration error')
  }
}
</script>

<template>
  <div class="page">
    <div class="signup">
      <div class="signup__info">
        <h1 class="signup-title">Create your Account</h1>

        <div class="signup__actions">
          <div class="signup-name">
            <input
              class="input"
              type="text"
              placeholder="First name"
              v-model="firstName"
              required
            />
            <input class="input" type="text" placeholder="Last name" v-model="lastName" required />
          </div>
          <input class="input" type="text" placeholder="Username" v-model="userName" required />
          <input class="input" type="password" placeholder="Password" v-model="password" required />
          <button @click="handleSignUp" class="signup__actions-sign-in">Create an account</button>
        </div>

        <span class="span">or</span>

        <div class="signup__info-details">
          <p class="signup__description">Already have an account?</p>
          <a class="signup__sign-up" href="/login">Login here</a>
        </div>
      </div>

      <div class="signup__image-wrapper">
        <img class="signup__image" src="/images/woman.png" alt="Sign Up Illustration" />
      </div>
    </div>
  </div>
</template>

<style scoped>
.page {
  display: flex;
  justify-content: center;
  align-items: center;
  min-height: 100vh;
  background-color: rgb(248, 245, 245);
}

.input {
  padding: 10px 0 10px 5px;
  border-width: 1px;
  border-radius: 4px;
  width: 100%;
  box-sizing: border-box;
}

.span {
  display: flex;
  align-items: center;
  text-align: center;
  margin-top: 20px;
  color: gray;
  gap: 12px;
}

.span::before,
.span::after {
  content: '';
  flex: 1;
  height: 1px;
  background-color: gray;
}

.signup-name {
  display: flex;
  gap: 10px;
}

.signup {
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

.signup__info {
  padding: 40px 0 0 40px;
  width: 100%;
}

.signup-title {
  font-size: 34px;
  font-weight: 600;
}

.signup__info-details {
  margin-top: 12px;
  display: flex;
  justify-content: center;
  gap: 4px;
}

.signup__description {
  font-size: 13px;
  color: rgb(196, 191, 191);
}

.signup__sign-up {
  font-size: 13px;
  color: rgb(77, 77, 255);
}

.signup__actions {
  display: flex;
  flex-direction: column;
  gap: 14px;
  margin-top: 16px;
  width: 100%;
}

.signup__actions-sign-in {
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

.signup__actions-sign-in:hover {
  background-color: rgb(40, 40, 200);
}

.signup__image {
  width: 100%;
  height: 100%;
  object-fit: cover;
}

.signup__image-wrapper {
  width: 827px;
  max-width: 50%;
  height: 100%;
}
</style>
