<script setup>
defineOptions({
    name: 'Index'
})

import { usePostStore } from '@/stores/post';
import { onMounted } from 'vue';

onMounted(()  => {
    postStore.getPosts()
})

const postStore = usePostStore()

</script>

<template>
    <div class="space-y-6">
        <header class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Контент</p>
                <h1 class="mt-2 text-2xl font-semibold tracking-tight text-slate-900 sm:text-3xl">Публикации</h1>
                <p class="mt-2 text-sm text-slate-500">Все записи блога: просмотр, редактирование и удаление.</p>
            </div>
            <router-link class="inline-flex w-full items-center justify-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700 sm:w-auto" :to="{name: 'admin.posts.create'}">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Новый пост
            </router-link>
        </header>

        <div class="overflow-hidden rounded-2xl border border-slate-200 bg-white shadow-sm">
            <div class="overflow-x-auto">
                <table class="min-w-[640px] divide-y divide-slate-200">
                    <thead class="bg-slate-50/80">
                        <tr>
                            <th class="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">ID</th>
                            <th class="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Заголовок</th>
                            <th class="px-5 py-3.5 text-left text-xs font-semibold uppercase tracking-wide text-slate-500">Содержание</th>
                            <th class="px-5 py-3.5 text-right text-xs font-semibold uppercase tracking-wide text-slate-500">Действия</th>
                        </tr>
                    </thead>
                    <tbody class="divide-y divide-slate-100 bg-white">
                        <tr v-for="post in postStore.posts" class="transition hover:bg-slate-50/70">
                            <td class="whitespace-nowrap px-5 py-4">
                                <span class="font-mono text-sm text-slate-400">{{ post.id }}</span>
                            </td>
                            <td class="px-5 py-4">
                                <router-link class="font-medium text-slate-900 underline-offset-4 transition hover:text-indigo-600 hover:underline" :to="{name: 'admin.posts.show', params: {id: post.id}}">{{ post.title }}</router-link>
                            </td>
                            <td class="max-w-md px-5 py-4 text-sm text-slate-600">
                                <p class="line-clamp-2">{{ post.content }}</p>
                            </td>
                            <td class="whitespace-nowrap px-5 py-4 text-right">
                                <div class="flex items-center justify-end gap-1">
                                    <router-link :to="{name: 'admin.posts.edit', params: {id: post.id}}" class="rounded-lg p-2 text-slate-400 transition hover:bg-indigo-50 hover:text-indigo-600" title="Редактировать">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L6.832 19.82a4.5 4.5 0 0 1-1.897 1.13l-2.685.8.8-2.685a4.5 4.5 0 0 1 1.13-1.897L16.863 4.487Zm0 0L19.5 7.125" />
                                        </svg>
                                    </router-link>
                                    <button type="button" @click="postStore.deletePost(post.id)" class="rounded-lg p-2 text-slate-400 transition hover:bg-red-50 hover:text-red-600" title="Удалить">
                                        <svg xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-5">
                                            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
                                        </svg>
                                    </button>
                                </div>
                            </td>
                        </tr>
                    </tbody>
                </table>
            </div>
            <div v-if="!postStore.posts.length" class="border-t border-slate-100 px-6 py-14 text-center">
                <p class="font-medium text-slate-700">Публикаций пока нет</p>
                <p class="mt-1 text-sm text-slate-500">Нажмите «Новый пост», чтобы добавить первую запись.</p>
            </div>
        </div>
    </div>
</template>
