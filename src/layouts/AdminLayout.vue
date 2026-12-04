<script setup>
import { useAuthStore } from '@/stores/auth'
import { useRouter } from 'vue-router'

defineOptions({
    name: 'AdminLayout'
})

const authStore = useAuthStore()
const router = useRouter()

async function logout() {
    authStore.logout()
    await router.push({ name: 'auth.login' })
}
</script>

<template>
    <div class="min-h-screen bg-slate-100 text-slate-900 lg:flex">
        <aside class="flex w-full shrink-0 flex-col bg-slate-900 p-3 text-slate-300 sm:p-4 lg:sticky lg:top-0 lg:h-screen lg:w-64 lg:p-6">
            <div class="mb-3 flex items-center gap-3 px-1 sm:mb-4 lg:mb-8">
                <span class="grid size-9 place-items-center rounded-xl bg-indigo-500 text-white shadow-lg shadow-indigo-900/40">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M12 6.75V3m0 3.75a5.25 5.25 0 0 1 5.25 5.25M12 6.75A5.25 5.25 0 0 0 6.75 12M12 21a9 9 0 1 0 0-18 9 9 0 0 0 0 18Z" />
                    </svg>
                </span>
                <div class="leading-tight">
                    <p class="text-sm font-semibold text-white">mini<span class="text-indigo-400">blog</span></p>
                    <p class="text-xs text-slate-500">admin panel</p>
                </div>
            </div>

            <p class="mb-2 hidden px-3 text-[11px] font-semibold uppercase tracking-widest text-slate-500 lg:block">Управление</p>
            <nav class="flex gap-1 overflow-x-auto pb-1 lg:block lg:space-y-1 lg:pb-0">
                <router-link :to="{ name: 'admin.dashboard.index' }" class="group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-slate-800 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5 text-slate-500 group-hover:text-indigo-400">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M3.75 6.75h16.5M3.75 12h16.5m-16.5 5.25h16.5" />
                    </svg>
                    Дашборд
                </router-link>
                <router-link :to="{ name: 'admin.posts.index' }" class="group flex shrink-0 items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium transition hover:bg-slate-800 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5 text-slate-500 group-hover:text-indigo-400">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                    Публикации
                </router-link>
            </nav>

            <div class="mt-3 border-t border-slate-800 pt-3 sm:mt-4 sm:pt-4 lg:mt-auto lg:pt-6">
                <router-link :to="{ name: 'posts.index' }" class="flex items-center gap-3 rounded-xl px-3 py-2.5 text-sm font-medium text-slate-400 transition hover:bg-slate-800 hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M8.25 9V5.25A2.25 2.25 0 0 1 10.5 3h6a2.25 2.25 0 0 1 2.25 2.25v13.5A2.25 2.25 0 0 1 16.5 21h-6a2.25 2.25 0 0 1-2.25-2.25V15m-3 0-3-3m0 0 3-3m-3 3H15" />
                    </svg>
                    На сайт
                </router-link>
            </div>
        </aside>

        <div class="flex min-w-0 flex-1 flex-col">
            <header class="sticky top-0 z-20 flex h-14 items-center justify-between gap-2 border-b border-slate-200 bg-white/85 px-4 backdrop-blur-xl sm:h-16 sm:gap-3 sm:px-8">
                <div class="flex min-w-0 items-center gap-2 text-sm">
                    <span class="hidden text-slate-400 sm:inline">Панель управления</span>
                    <span class="hidden text-slate-300 sm:inline">/</span>
                    <span class="truncate font-medium text-slate-700">mini blog</span>
                </div>
                <div class="flex items-center gap-2 sm:gap-3">
                    <div class="hidden text-right leading-tight sm:block">
                        <p class="text-sm font-medium text-slate-700">{{ authStore.user?.name }}</p>
                        <p class="text-xs text-slate-400">{{ authStore.user?.email }}</p>
                    </div>
                    <span class="inline-flex items-center gap-2 rounded-full bg-indigo-50 px-3 py-1.5 text-xs font-semibold text-indigo-700 ring-1 ring-inset ring-indigo-200">
                        <span class="size-1.5 rounded-full bg-indigo-500"></span>
                        ADMIN
                    </span>
                    <button type="button" class="rounded-lg border border-slate-200 px-3 py-1.5 text-xs font-semibold text-slate-600 transition hover:border-rose-300 hover:text-rose-600" @click="logout">
                        Выйти
                    </button>
                </div>
            </header>

            <main class="mx-auto w-full max-w-6xl flex-1 p-4 sm:p-8">
                <slot />
            </main>
        </div>
    </div>
</template>
