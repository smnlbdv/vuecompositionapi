<script setup>
import { useAuthStore } from '@/stores/auth'
import { reactive, ref } from 'vue'

defineOptions({
    name: 'Register'
})

const authStore = useAuthStore()

const form = reactive({
    name: '',
    email: '',
    password: '',
    confirm: '',
    agree: false,
})

const errors = reactive({
    name: '',
    email: '',
    password: '',
    confirm: '',
    agree: '',
})

const loading = ref(false)
const success = ref(false)
const serverError = ref('')

const inputBase = 'w-full rounded-xl border bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:ring-2'

function inputClass(error) {
    return error
        ? `${inputBase} border-rose-300 focus:border-rose-400 focus:ring-rose-100`
        : `${inputBase} border-slate-200 focus:border-indigo-400 focus:ring-indigo-100`
}

function validate() {
    Object.keys(errors).forEach((key) => {
        errors[key] = ''
    })

    let valid = true

    if (!form.name.trim()) {
        errors.name = 'Укажите имя'
        valid = false
    } else if (form.name.trim().length < 2) {
        errors.name = 'Имя должно содержать минимум 2 символа'
        valid = false
    }

    if (!form.email.trim()) {
        errors.email = 'Укажите email'
        valid = false
    } else if (!/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(form.email)) {
        errors.email = 'Похоже, это не email'
        valid = false
    }

    if (!form.password) {
        errors.password = 'Придумайте пароль'
        valid = false
    } else if (form.password.length < 8) {
        errors.password = 'Пароль должен быть не короче 8 символов'
        valid = false
    }

    if (!form.confirm) {
        errors.confirm = 'Повторите пароль'
        valid = false
    } else if (form.confirm !== form.password) {
        errors.confirm = 'Пароли не совпадают'
        valid = false
    }

    if (!form.agree) {
        errors.agree = 'Нужно согласиться с условиями'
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
        await authStore.register({
            name: form.name.trim(),
            email: form.email.trim(),
            password: form.password,
        })
        success.value = true
    } catch (error) {
        serverError.value =
            error?.response?.data?.message ||
            error?.message ||
            'Не удалось создать аккаунт. Попробуйте ещё раз.'
    } finally {
        loading.value = false
    }
}

</script>

<template>
    <div class="mx-auto max-w-xl">
        <div class="overflow-hidden rounded-3xl border border-zinc-200 bg-white shadow-sm">
            <div class="border-b border-zinc-100 bg-zinc-50/70 px-5 py-7 sm:px-10 sm:py-8">
                <span class="inline-flex items-center gap-2 rounded-full border border-indigo-100 bg-indigo-50 px-3 py-1 text-xs font-semibold uppercase tracking-widest text-indigo-600">
                    <span class="size-1.5 rounded-full bg-indigo-500"></span>
                    Аккаунт
                </span>
                <h1 class="mt-4 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">
                    Создайте аккаунт
                </h1>
                <p class="mt-2 text-sm text-slate-500">
                    Заполните форму — и вы сможете сохранять посты и управлять публикациями.
                </p>
            </div>

            <!-- Успешная регистрация -->
            <div v-if="success" class="px-5 py-9 text-center sm:px-10 sm:py-10">
                <span class="mx-auto grid size-14 place-items-center rounded-2xl bg-emerald-50 text-emerald-600">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" class="size-7">
                        <path stroke-linecap="round" stroke-linejoin="round" d="m4.5 12.75 6 6 9-13.5" />
                    </svg>
                </span>
                <h2 class="mt-5 text-xl font-semibold tracking-tight text-slate-900">Аккаунт создан</h2>
                <p class="mt-2 text-sm text-slate-500">
                    Добро пожаловать, <span class="font-medium text-slate-700">{{ authStore.user?.name }}</span>!
                    Данные отправлены на {{ authStore.user?.email }}.
                </p>

                <div class="mt-7 flex flex-col gap-3 sm:flex-row sm:justify-center">
                    <router-link :to="{ name: 'admin.dashboard.index' }" class="inline-flex items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">
                        Перейти в панель
                    </router-link>
                    <router-link :to="{ name: 'posts.index' }" class="inline-flex items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                        К постам
                    </router-link>
                </div>
            </div>

            <!-- Форма -->
            <form v-else class="space-y-5 px-5 py-7 sm:px-10 sm:py-8" novalidate @submit.prevent="onSubmit">
                <div v-if="serverError" class="rounded-xl border border-rose-200 bg-rose-50 px-4 py-3 text-sm text-rose-700">
                    {{ serverError }}
                </div>

                <div>
                    <label for="name" class="mb-2 block text-sm font-medium text-slate-700">Имя</label>
                    <input
                        id="name"
                        v-model.trim="form.name"
                        type="text"
                        autocomplete="name"
                        placeholder="Как к вам обращаться"
                        :class="inputClass(errors.name)"
                        @input="errors.name = ''"
                    >
                    <p v-if="errors.name" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.name }}</p>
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
                        autocomplete="new-password"
                        placeholder="Минимум 8 символов"
                        :class="inputClass(errors.password)"
                        @input="errors.password = ''"
                    >
                    <p v-if="errors.password" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.password }}</p>
                </div>

                <div>
                    <label for="confirm" class="mb-2 block text-sm font-medium text-slate-700">Повторите пароль</label>
                    <input
                        id="confirm"
                        v-model="form.confirm"
                        type="password"
                        autocomplete="new-password"
                        placeholder="Ещё раз"
                        :class="inputClass(errors.confirm)"
                        @input="errors.confirm = ''"
                    >
                    <p v-if="errors.confirm" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.confirm }}</p>
                </div>

                <div>
                    <label class="flex items-start gap-3 text-sm text-slate-600">
                        <input
                            v-model="form.agree"
                            type="checkbox"
                            class="mt-0.5 size-4 rounded border-slate-300 accent-indigo-600 focus:ring-indigo-400"
                            @change="errors.agree = ''"
                        >
                        <span>
                            Я согласен с
                            <a href="#" class="font-medium text-indigo-600 transition hover:text-indigo-700">условиями использования</a>
                            и обработкой данных.
                        </span>
                    </label>
                    <p v-if="errors.agree" class="mt-1.5 text-xs font-medium text-rose-600">{{ errors.agree }}</p>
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
                    {{ loading ? 'Создаём аккаунт…' : 'Создать аккаунт' }}
                </button>

                <p class="text-center text-sm text-slate-500">
                    Уже есть аккаунт?
                    <router-link :to="{ name: 'auth.login' }" class="font-semibold text-indigo-600 transition hover:text-indigo-700">Войти</router-link>
                </p>
            </form>
        </div>
    </div>
</template>
