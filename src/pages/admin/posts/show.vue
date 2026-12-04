<script setup>
defineOptions({
    name: 'Show'
})

import { usePostStore } from '@/stores/post';
import { onMounted } from 'vue';

onMounted(()  => {
    postStore.getPost()
})

const postStore = usePostStore()

</script>

<template>
    <div class="mx-auto max-w-2xl space-y-6">
        <header class="flex flex-wrap items-start justify-between gap-4">
            <div>
                <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Публикации</p>
                <h1 class="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Просмотр</h1>
            </div>
            <div class="flex w-full flex-wrap gap-2 sm:w-auto">
                <router-link :to="{ name: 'admin.posts.edit', params: { id: postStore.post.id } }" class="inline-flex w-full items-center justify-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto">Редактировать</router-link>
                <router-link :to="{ name: 'admin.posts.index' }" class="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:w-auto">К списку</router-link>
            </div>
        </header>

        <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Заголовок</p>
            <h2 class="mt-2 break-words text-xl font-semibold text-slate-900">{{ postStore.post.title || '—' }}</h2>
            <hr class="my-6 border-slate-100">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Содержание</p>
            <p class="mt-2 whitespace-pre-wrap break-words text-base leading-relaxed text-slate-700">{{ postStore.post.content || '—' }}</p>
        </article>
    </div>
</template>
