<script setup>
// Шапка клиентской части: показывает состояние авторизации из Pinia.
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

defineOptions({
    name: 'ClientLayout'
})

const authStore = useAuthStore()
const router = useRouter()

async function logout() {
    authStore.logout()
    await router.push({ name: 'posts.index' })
}
</script>

<template>
    <div class="relative flex flex-col justify-between min-h-screen bg-zinc-50 text-zinc-900">
        <header class="sticky top-0 z-30 border-b border-zinc-200/80 bg-white/85 backdrop-blur-xl">
            <div class="mx-auto flex h-16 max-w-6xl items-center justify-between gap-3 px-4 sm:gap-4 sm:px-8">
                <router-link :to="{ name: 'posts.index' }" class="group flex items-center gap-3">
                    <span class="grid size-9 place-items-center rounded-xl bg-indigo-600 text-white shadow-lg shadow-indigo-600/25 transition-transform duration-300 group-hover:-rotate-6">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75V3m0 3.75a5.25 5.25 0 0 1 5.25 5.25M12 6.75A5.25 5.25 0 0 0 6.75 12M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                        </svg>
                    </span>
                    <span class="text-base font-semibold tracking-tight">mini<span class="text-indigo-600">blog</span></span>
                </router-link>

                <nav class="flex items-center gap-1 text-sm font-medium">
                    <template v-if="authStore.isAuthenticated">
                        <span class="hidden px-2 text-zinc-500 sm:block" :title="authStore.user?.email">Приветствуем, {{ authStore.user?.name }}!</span>
                        <router-link :to="{ name: 'admin.dashboard.index' }" class="rounded-lg px-2.5 py-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 sm:px-3">Панель</router-link>
                        <button type="button" class="ml-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-700 shadow-sm transition hover:border-rose-300 hover:text-rose-600" @click="logout">Выйти</button>
                    </template>
                    <template v-else>
                        <router-link :to="{ name: 'auth.register' }" class="hidden rounded-lg px-3 py-2 text-zinc-600 transition hover:bg-zinc-100 hover:text-zinc-900 sm:block">Регистрация</router-link>
                        <router-link :to="{ name: 'auth.login' }" class="ml-1 rounded-lg border border-zinc-200 bg-white px-3 py-2 text-zinc-700 shadow-sm transition hover:border-indigo-300 hover:text-indigo-600">Войти</router-link>
                    </template>
                </nav>
            </div>
        </header>

        <main class="mx-auto mb-auto w-full max-w-6xl px-4 py-8 sm:px-8 sm:py-12 lg:py-16">
            <slot />
        </main>

        <footer class="w-full border-t border-zinc-200 bg-white">
            <div class="mx-auto flex max-w-6xl flex-col gap-2 px-4 py-6 text-sm text-zinc-500 sm:flex-row sm:items-center sm:justify-between sm:px-8">
                <span>© 2026 mini<span class="font-medium text-zinc-700">blog</span></span>
                <span>Сделано на Vue 3 · Tailwind CSS</span>
            </div>
        </footer>
    </div>
</template>
