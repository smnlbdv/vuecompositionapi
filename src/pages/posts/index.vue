<script setup>
import { usePostStore } from '@/stores/post';
import { Paginator } from 'primevue';
import { onMounted, ref, watch } from 'vue';

onMounted(()  => {
    postStore.getPosts() 
})

const postStore = usePostStore()
const first = ref(0);
const rows = ref(10);

watch(first, () => {
    const page = first.value / rows.value + 1;
    postStore.getPostsIndex(page, rows.value)
}, {immediate: true})


</script>

<template>
    <div class="space-y-12">
        <section class="relative overflow-hidden rounded-3xl bg-slate-900 px-5 py-10 text-white shadow-2xl shadow-slate-900/15 sm:px-10 sm:py-14 lg:px-12 lg:py-16">
            <div class="pointer-events-none absolute -right-24 -top-32 size-80 rounded-full bg-indigo-500/25 blur-3xl"></div>
            <div class="pointer-events-none absolute -bottom-40 left-1/3 size-72 rounded-full bg-sky-500/10 blur-3xl"></div>

            <div class="relative z-10 max-w-2xl">
                <span class="uppercase inline-flex items-center gap-2 rounded-full border border-white/15 bg-white/10 px-3 py-1 text-xs font-medium text-indigo-200 backdrop-blur">
                    <span class="size-1.5 rounded-full bg-emerald-400"></span>
                    Блог о важном
                </span>
                <h1 class="title-page mt-6 text-3xl font-semibold tracking-tight sm:text-4xl md:text-5xl">Идеи, которые<br><span class="text-indigo-400">стоит записать</span></h1>
                <p class="mt-5 max-w-lg text-sm leading-relaxed text-slate-300 sm:text-base sm:leading-6">Короткие заметки и размышления. Листайте ленту или загляните в админ-панель, чтобы добавить свою публикацию.</p>
                <div class="mt-8 flex flex-col gap-3 sm:flex-row sm:flex-wrap">
                    <a href="#feed" class="inline-flex items-center justify-center rounded-xl bg-indigo-500 px-5 py-2.5 text-sm font-semibold text-white shadow-lg shadow-indigo-900/30 transition hover:bg-indigo-400">Смотреть публикации</a>
                    <router-link :to="{name: 'admin.posts.create'}" class="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-semibold text-white transition hover:bg-white/10">Написать пост</router-link>
                </div>
            </div>
            <img class="pointer-events-none absolute -right-15 top-0 hidden h-110 select-none lg:block" src="@/assets/main-bg.png" alt="" />
        </section>

        <section id="feed" class="scroll-mt-24">
            <div class="mb-6 flex flex-wrap items-end justify-between gap-3">
                <div>
                    <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Лента</p>
                    <h2 class="mt-1 text-2xl font-semibold tracking-tight text-zinc-900">Публикации</h2>
                </div>
                <span class="rounded-full border border-zinc-200 bg-white px-3 py-1.5 text-xs font-medium text-zinc-500 shadow-sm">
                    {{ postStore.posts.length }} шт.
                </span>
            </div>

            <div v-if="postStore.posts.length" class="grid gap-4 sm:gap-5 md:grid-cols-2 lg:grid-cols-3">
                <article v-for="post in postStore.postsIndex" class="group flex min-h-56 flex-col overflow-hidden rounded-2xl border border-zinc-200 bg-white p-5 shadow-sm transition duration-300 hover:-translate-y-1 hover:border-indigo-200 hover:shadow-xl hover:shadow-zinc-200/70 sm:p-6">
                    <div class="h-1 w-10 rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-300 group-hover:w-16"></div>
                    <span class="mt-5 w-fit rounded-md bg-zinc-100 px-2 py-1 font-mono text-[11px] text-zinc-500">#{{ post.id }}</span>
                    <h3 class="mt-3 break-words text-lg font-semibold leading-snug tracking-tight text-zinc-900">{{ post.title }}</h3>
                    <p class="mt-2 line-clamp-3 break-words text-sm leading-relaxed text-zinc-500">{{ post.content }}</p>
                    <router-link class="font-medium text-slate-900 underline-offset-4 transition hover:text-indigo-600 hover:underline" :to="{name: 'posts.show', params: {id: post.id}}">
                        <span class="mt-auto pt-5 text-xs font-semibold text-indigo-600 opacity-0 transition group-hover:opacity-100">Читать далее →</span>
                    </router-link>
                </article>
            </div>

            <div v-else class="rounded-2xl border border-dashed border-zinc-300 bg-white px-6 py-16 text-center">
                <span class="mx-auto grid size-12 place-items-center rounded-2xl bg-zinc-100 text-zinc-400">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.5" class="size-6">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25M9 12h6m-6 3h4m-6.75 6H5.625c-.621 0-1.125-.504-1.125-1.125V5.625c0-.621.504-1.125 1.125-1.125h12.75c.621 0 1.125.504 1.125 1.125v11.25c0 .621-.504 1.125-1.125 1.125H9Z" />
                    </svg>
                </span>
                <p class="mt-4 font-semibold text-zinc-800">Пока нет публикаций</p>
                <p class="mt-1 text-sm text-zinc-500">Добавьте первую запись в админ-панели.</p>
            </div>
        </section>
        <Paginator class="paginator" v-model:first="first" v-model:rows="rows" :totalRecords="postStore.posts.length" />
    </div>
</template>

<style scoped>
    .title-page {
        font-family: "Riverhack", sans-serif;
        letter-spacing: 2px;
    }
    .title-page::first-letter {
        font-size: 1.2em; /* Увеличиваем размер в 1.8 раза */
        line-height: 1;   /* Важно для рукописных шрифтов! */
        vertical-align: baseline; 
    }
</style>
