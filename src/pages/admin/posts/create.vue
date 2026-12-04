<script setup>
import { usePostStore } from '@/stores/post';
import { onMounted } from 'vue';

defineOptions({
    name: 'Create'
})

const postStore = usePostStore()

onMounted(() => {
    postStore.post = {}
})


</script>

<template>
    <div class="mx-auto max-w-2xl space-y-6">
        <header>
            <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Публикации</p>
            <h1 class="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Новый пост</h1>
            <p class="mt-2 text-sm text-slate-500">Заполните поля и сохраните запись.</p>
        </header>

        <div class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <div class="space-y-5">
                <div>
                    <label class="mb-2 block text-sm font-medium text-slate-700">Заголовок</label>
                    <input v-model="postStore.post.title" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" type="text" placeholder="Например: Первая заметка">
                </div>
                <div>
                    <label class="mb-2 block text-sm font-medium text-slate-700">Содержание</label>
                    <textarea v-model="postStore.post.content" rows="8" class="w-full rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm text-slate-900 shadow-sm outline-none transition placeholder:text-slate-400 focus:border-indigo-400 focus:ring-2 focus:ring-indigo-100" placeholder="Текст публикации…"></textarea>
                </div>
                <div class="flex flex-wrap items-center gap-3 pt-2">
                    <a @click.prevent="postStore.storePost" class="inline-flex w-full cursor-pointer items-center justify-center rounded-xl bg-indigo-600 px-5 py-2.5 text-sm font-semibold text-white shadow-sm transition hover:bg-indigo-700 sm:w-auto" href="#">Опубликовать</a>
                    <router-link :to="{ name: 'admin.posts.index' }" class="inline-flex w-full items-center justify-center rounded-xl border border-slate-200 px-5 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50 sm:w-auto">Отмена</router-link>
                </div>
            </div>
        </div>
    </div>
</template>
