// stores/auth.js
import { defineStore } from 'pinia'
import axios from 'axios'
import api from '@/api/auth'

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: null,
    token: localStorage.getItem('token') || null,
    loading: false,
    error: null,
  }),

  getters: {
    isAuthenticated: (state) => !!state.token,
  },

  actions: {
    async signUp(firstName: string, lastName: string, userName: string, password: string) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/auth/signup', {
          username: userName,
          firstName: firstName,
          lastName: lastName,
          middleName: 'Mexridinovich',
          roles: [
            {
              id: 4,
              name: 'ROLE_INVENTORY_MODERATOR',
              description: 'Inventory moderator',
            },
          ],
          jobId: 2,
          birthDate: '2025-05-01',
          password: password,
          status: 'ACTIVE',
        })

        this.token = data.token
        this.user = data.user

        localStorage.setItem('token', this.token)

        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

        return true
      } catch (err) {
        console.error('SignUp error:', err.response?.data || err.message)
        this.error = err.response?.data?.message || 'Ошибка регистрации'
        return false
      } finally {
        this.loading = false
      }
    },

    async logIn(userName: string, password: string) {
      this.loading = true
      this.error = null
      try {
        const { data } = await api.post('/auth/login', {
          username: userName,
          password: password,
        })

        this.token = data.token
        this.user = data.user

        localStorage.setItem('token', this.token)

        axios.defaults.headers.common['Authorization'] = `Bearer ${this.token}`

        return true
      } catch (err) {
        console.error('LogIn error:', err.response?.data || err.message)
        this.error = err.response?.data?.message || 'Ошибка входа'
        return false
      } finally {
        this.loading = false
      }
    },

    async logOut() {
      this.loading = true
      this.error = null
      try {
        this.token = null
        this.user = null

        localStorage.removeItem('token')

        delete axios.defaults.headers.common['Authorization']

        return true
      } catch (err) {
        console.error('LogOut error:', err.response?.data || err.message)
        this.error = err.response?.data?.message || 'Ошибка выхода'
        return false
      } finally {
        this.loading = false
      }
    },
  },
})
