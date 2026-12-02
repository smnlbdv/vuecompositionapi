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
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Просмотр</h1>
            </div>
            <div class="flex flex-wrap gap-2">
                <router-link :to="{ name: 'admin.posts.edit', params: { id: postStore.post.id } }" class="inline-flex items-center rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700">Редактировать</router-link>
                <router-link :to="{ name: 'admin.posts.index' }" class="inline-flex items-center rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">К списку</router-link>
            </div>
        </header>

        <article class="rounded-2xl border border-slate-200 bg-white p-6 shadow-sm sm:p-8">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Заголовок</p>
            <h2 class="mt-2 text-xl font-semibold text-slate-900">{{ postStore.post.title || '—' }}</h2>
            <hr class="my-6 border-slate-100">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Содержание</p>
            <p class="mt-2 whitespace-pre-wrap text-base leading-relaxed text-slate-700">{{ postStore.post.content || '—' }}</p>
        </article>
    </div>
</template>
