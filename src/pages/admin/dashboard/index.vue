<script setup>
defineOptions({
    name: 'Index'
})
</script>

<template>
    <div class="space-y-8">
        <header class="flex flex-wrap items-end justify-between gap-4">
            <div>
                <p class="text-xs font-semibold uppercase tracking-widest text-indigo-600">Админ-панель</p>
                <h1 class="mt-2 text-3xl font-semibold tracking-tight text-slate-900">Дашборд</h1>
                <p class="mt-2 text-sm text-slate-500">Управляйте контентом блога в одном месте.</p>
            </div>
            <router-link :to="{ name: 'admin.posts.create' }" class="inline-flex items-center gap-2 rounded-xl bg-indigo-600 px-4 py-2.5 text-sm font-semibold text-white shadow-sm shadow-indigo-600/20 transition hover:bg-indigo-700">
                <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                    <path stroke-linecap="round" stroke-linejoin="round" d="M12 4.5v15m7.5-7.5h-15" />
                </svg>
                Новый пост
            </router-link>
        </header>

        <div class="grid gap-5 sm:grid-cols-2">
            <router-link :to="{ name: 'admin.posts.index' }" class="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg">
                <span class="grid size-11 place-items-center rounded-xl bg-indigo-50 text-indigo-600 transition group-hover:bg-indigo-600 group-hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M19.5 14.25v-2.625a3.375 3.375 0 0 0-3.375-3.375h-1.5A1.125 1.125 0 0 1 13.5 7.125v-1.5a3.375 3.375 0 0 0-3.375-3.375H8.25m0 12.75h7.5m-7.5 3H12M10.5 2.25H5.625c-.621 0-1.125.504-1.125 1.125v17.25c0 .621.504 1.125 1.125 1.125h12.75c.621 0 1.125-.504 1.125-1.125V11.25a9 9 0 0 0-9-9Z" />
                    </svg>
                </span>
                <h2 class="mt-5 font-semibold text-slate-900">Публикации</h2>
                <p class="mt-1 text-sm text-slate-500">Список записей, редактирование и удаление.</p>
                <span class="mt-4 inline-block text-xs font-semibold text-indigo-600">Открыть →</span>
            </router-link>

            <a href="/posts" class="group rounded-2xl border border-slate-200 bg-white p-6 shadow-sm transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-lg">
                <span class="grid size-11 place-items-center rounded-xl bg-sky-50 text-sky-600 transition group-hover:bg-sky-600 group-hover:text-white">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" class="size-5">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M2.25 12l8.954-8.955c.44-.439 1.152-.439 1.591 0L21.75 12M4.5 9.75v10.125c0 .621.504 1.125 1.125 1.125H9.75v-4.875c0-.621.504-1.125 1.125-1.125h2.25c.621 0 1.125.504 1.125 1.125V21h4.125c.621 0 1.125-.504 1.125-1.125V9.75M8.25 21h8.25" />
                    </svg>
                </span>
                <h2 class="mt-5 font-semibold text-slate-900">Публичный сайт</h2>
                <p class="mt-1 text-sm text-slate-500">Посмотреть, как обновления выглядят для читателей.</p>
                <span class="mt-4 inline-block text-xs font-semibold text-sky-600">Открыть →</span>
            </a>
        </div>
    </div>
</template>
