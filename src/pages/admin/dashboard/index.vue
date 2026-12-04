<script setup>
import { useAuthStore } from '@/stores/auth'
import { usePostStore } from '@/stores/post'
import { computed, onMounted } from 'vue'

const postStore = usePostStore()
const authStore = useAuthStore()

const totalPosts = computed(() => postStore.posts.length)
const latestPost = computed(() => postStore.posts[postStore.posts.length - 1] ?? null)
const authorName = computed(() => authStore.user?.name || 'Автор')

onMounted(() => {
    if (!postStore.posts.length) {
        postStore.getPosts()
    }
})
</script>

<template>
    <div class="space-y-8">
        <header>
            <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Обзор</p>
            <h1 class="mt-2 text-2xl font-semibold tracking-tight text-zinc-900 sm:text-3xl">Дашборд</h1>
            <p class="mt-2 text-sm text-zinc-500">Короткая сводка по вашему блогу.</p>
        </header>

        <div class="grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3">
            <div class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex items-start justify-between">
                    <span class="grid size-10 place-items-center rounded-xl bg-indigo-50 text-indigo-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m2.25 0H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                        </svg>
                    </span>
                    <span class="text-xs font-medium text-zinc-400">всего</span>
                </div>
                <p class="mt-5 text-sm font-medium text-zinc-500">Публикаций</p>
                <p class="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">{{ totalPosts }}</p>
            </div>

            <div class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex items-start justify-between">
                    <span class="grid size-10 place-items-center rounded-xl bg-emerald-50 text-emerald-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 18 9 11.25l4.306 4.307a11.95 11.95 0 0 1 5.814-5.519l2.74-1.22m0 0-5.94-2.28m5.94 2.28-2.28 5.941" />
                        </svg>
                    </span>
                    <span class="text-xs font-medium text-zinc-400">последняя</span>
                </div>
                <p class="mt-5 text-sm font-medium text-zinc-500">Последний пост</p>
                <p v-if="latestPost" class="mt-1 line-clamp-2 text-base font-semibold leading-snug tracking-tight text-zinc-900">{{ latestPost.title }}</p>
                <p v-else class="mt-1 text-3xl font-semibold tracking-tight text-zinc-900">—</p>
            </div>

            <div class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:p-6">
                <div class="flex items-start justify-between">
                    <span class="grid size-10 place-items-center rounded-xl bg-sky-50 text-sky-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M15.75 6a3.75 3.75 0 1 1-7.5 0 3.75 3.75 0 0 1 7.5 0ZM4.501 20.118a7.5 7.5 0 0 1 14.998 0A17.933 17.933 0 0 1 12 21.75c-2.676 0-5.216-.584-7.499-1.632Z" />
                        </svg>
                    </span>
                    <span class="text-xs font-medium text-zinc-400">сессия</span>
                </div>
                <p class="mt-5 text-sm font-medium text-zinc-500">Автор</p>
                <p class="mt-1 truncate text-xl font-semibold tracking-tight text-zinc-900">{{ authorName }}</p>
            </div>
        </div>

        <div class="rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm sm:flex sm:items-center sm:justify-between sm:p-6">
            <div>
                <h2 class="font-semibold text-zinc-900">Хотите написать новую заметку?</h2>
                <p class="mt-1 text-sm text-zinc-500">Перейдите в админ-панель и добавьте публикацию.</p>
            </div>
            <router-link :to="{ name: 'admin.posts.create' }" class="mt-4 inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:mt-0 sm:w-auto">
                Создать пост
                <span aria-hidden="true">→</span>
            </router-link>
        </div>
    </div>
</template>
