<script setup>
import { useAuthStore } from '@/stores/auth'
import { reactive, ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
    name: 'Login'
})

const authStore = useAuthStore()
const route = useRoute()
const router = useRouter()

const form = reactive({
    email: '',
    password: '',
})

const errors = reactive({
    email: '',
    password: '',
})

const loading = ref(false)
const serverError = ref('')

const inputBase = 'w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2'

function inputClass(error) {
    return error
        ? `${inputBase} border-rose-300 focus:border-rose-400 focus:ring-rose-100`
        : `${inputBase} border-slate-200 focus:border-indigo-400 focus:ring-indigo-100`
}

function validate() {
    errors.email = ''
    errors.password = ''

    let valid = true

    if (!form.email.trim()) {
        errors.email = 'Укажите email'
        valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
        errors.email = 'Похоже, это не email'
        valid = false
    }

    if (!form.password) {
        errors.password = 'Введите пароль'
        valid = false
    }

    return valid
}

async function onSubmit() {
    serverError.value = ''

    if (!validate()) {
        return
    }

    loading.value = true

    try {
        await authStore.login({
            email: form.email.trim(),
            password: form.password,
        })

        const redirect =
            typeof route.query.redirect === 'string' && route.query.redirect.startsWith('/')
                ? route.query.redirect
                : null

        await router.push(redirect || { name: 'admin.dashboard.index' })
    } catch (error) {
        serverError.value =
            error?.response?.data?.message ||
            error?.message ||
            'Не удалось войти. Попробуйте ещё раз.'
    } finally {
        loading.value = false
    }
}
</script>

<template>
    <div class="mx-auto max-w-md">
        <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="border-b border-zinc-100 bg-zinc-50/70 px-5 py-7 sm:px-10 sm:py-8">
                <span class="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                    <span class="size-1.5 rounded-full bg-indigo-500"></span>
                    Вход
                </span>
                <h1 class="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    С возвращением
                </h1>
                <p class="mt-2 text-sm text-slate-500">
                    Введите email и пароль, чтобы попасть в панель управления.
                </p>
            </div>

            <form class="space-y-5 px-5 py-7 sm:px-10 sm:py-8" novalidate @submit.prevent="onSubmit">
                <div v-if="serverError" class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {{ serverError }}
                </div>

                <div>
                    <label for="email" class="mb-2 block text-sm font-medium text-slate-700">Email</label>
                    <input
                        id="email"
                        v-model.trim="form.email"
                        type="email"
                        autocomplete="email"
                        placeholder="you@example.com"
                        :class="inputClass(errors.email)"
                        @input="errors.email = ''"
                    >
                    <p v-if="errors.email" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.email }}</p>
                </div>

                <div>
                    <label for="password" class="mb-2 block text-sm font-medium text-slate-700">Пароль</label>
                    <input
                        id="password"
                        v-model="form.password"
                        type="password"
                        autocomplete="current-password"
                        placeholder="Ваш пароль"
                        :class="inputClass(errors.password)"
                        @input="errors.password = ''"
                    >
                    <p v-if="errors.password" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.password }}</p>
                </div>

                <button
                    type="submit"
                    :disabled="loading"
                    class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-5 py-3 text-sm font-semibold text-white shadow-lg shadow-indigo-600/20 transition hover:bg-indigo-700 disabled:cursor-not-allowed disabled:opacity-60"
                >
                    <svg v-if="loading" class="size-4 animate-spin" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                        <circle class="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" stroke-width="4" />
                        <path class="opacity-75" fill="currentColor" d="M4 12a8 8 0 0 1 8-8v4a4 4 0 0 0-4 4H4Z" />
                    </svg>
                    {{ loading ? 'Входим…' : 'Войти' }}
                </button>

                <p class="text-center text-sm text-slate-500">
                    Нет аккаунта?
                    <router-link :to="{ name: 'auth.register' }" class="font-semibold text-indigo-600 transition hover:text-indigo-700">Зарегистрироваться</router-link>
                </p>
            </form>
        </div>
    </div>
</template>
