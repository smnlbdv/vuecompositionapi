import { http } from '@/api/http'
import { defineStore } from 'pinia'

const STORAGE_KEY = 'miniblog.auth.user'

function readStoredUser() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY)
    return raw ? JSON.parse(raw) : null
  } catch {
    return null
  }
}

export const useAuthStore = defineStore('auth', {
  state: () => ({
    user: readStoredUser(),
  }),
  getters: {
    isAuthenticated: (state) => Boolean(state.user),
  },
  actions: {
    // Для демо забираем всех пользователей и сравниваем локально:
    // так email не зависит от регистра и поведения фильтра json-server.
    async fetchUsers() {
      try {
        const { data } = await http.get('/users')
        return Array.isArray(data) ? data : (data.data ?? [])
      } catch {
        throw new Error('Не удалось связаться с сервером. Проверьте, запущен ли json-server.')
      }
    },

    async findByEmail(email) {
      const users = await this.fetchUsers()
      return users.find(
        (user) => user.email?.toLowerCase() === email.toLowerCase()
      )
    },

    setUser(user) {
      this.user = user

      if (user) {
        localStorage.setItem(STORAGE_KEY, JSON.stringify(user))
      } else {
        localStorage.removeItem(STORAGE_KEY)
      }
    },

    async register({ name, email, password }) {
      const existing = await this.findByEmail(email)

      if (existing) {
        throw new Error('Пользователь с таким email уже зарегистрирован')
      }

      const { data: created } = await http.post('/users', {
        name,
        email,
        password,
        createdAt: new Date().toISOString(),
      })

      this.setUser({
        id: created.id,
        name: created.name,
        email: created.email,
      })

      return this.user
    },

    async login({ email, password }) {
      const user = await this.findByEmail(email)

      if (!user) {
        throw new Error('Пользователь с таким email не найден')
      }

      if (user.password !== password) {
        throw new Error('Неверный пароль')
      }

      this.setUser({
        id: user.id,
        name: user.name,
        email: user.email,
      })

      return this.user
    },

    logout() {
      this.setUser(null)
    },
  },
})
