<script setup>
import { usePostStore } from '@/stores/post'
import { computed, onMounted, onUnmounted, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'

defineOptions({
    name: 'Show'
})

const route = useRoute()
const router = useRouter()
const postStore = usePostStore()

const currentIndex = computed(() =>
    postStore.posts.findIndex((item) => String(item.id) === String(route.params.id))
)

const prevPost = computed(() =>
    currentIndex.value > 0 ? postStore.posts[currentIndex.value - 1] : null
)

const nextPost = computed(() =>
    currentIndex.value >= 0 ? postStore.posts[currentIndex.value + 1] ?? null : null
)

const positionLabel = computed(() =>
    currentIndex.value >= 0
        ? `${currentIndex.value + 1} / ${postStore.posts.length}`
        : `— / ${postStore.posts.length}`
)

const progress = computed(() => {
    if (currentIndex.value < 0 || !postStore.posts.length) {
        return 0
    }

    return ((currentIndex.value + 1) / postStore.posts.length) * 100
})

function goToPost(post) {
    if (!post) {
        return
    }

    router.push({ name: 'posts.show', params: { id: post.id } })
}

function onKeydown(event) {
    if (event.altKey || event.ctrlKey || event.metaKey) {
        return
    }

    if (event.key === 'ArrowLeft' && prevPost.value) {
        event.preventDefault()
        goToPost(prevPost.value)
    }

    if (event.key === 'ArrowRight' && nextPost.value) {
        event.preventDefault()
        goToPost(nextPost.value)
    }
}

onMounted(() => {
    if (!postStore.posts.length) {
        postStore.getPosts()
    }

    window.addEventListener('keydown', onKeydown)
})

onUnmounted(() => {
    window.removeEventListener('keydown', onKeydown)
})

watch(
    () => route.params.id,
    (id) => {
        postStore.getPost(id)
        window.scrollTo({ top: 0, behavior: 'smooth' })
    },
    { immediate: true }
)
</script>

<template>
    <div class="mx-auto max-w-2xl space-y-6">
        <header class="flex flex-wrap items-start justify-between gap-4">
            <div class="flex flex-wrap gap-2">
                <router-link :to="{ name: 'posts.index' }" class="inline-flex items-center gap-2 rounded-xl border border-slate-200 px-4 py-2.5 text-sm font-medium text-slate-600 transition hover:bg-slate-50">
                    <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                        <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                    </svg>
                    К списку
                </router-link>
            </div>

            <span v-if="postStore.posts.length > 1" class="rounded-full border border-zinc-200 bg-white px-3 py-1.5 font-mono text-[11px] text-zinc-500 shadow-sm">
                {{ positionLabel }}
            </span>
        </header>

        <article class="rounded-2xl border border-slate-200 bg-white p-5 shadow-sm sm:p-8">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Заголовок</p>
            <h2 class="mt-2 break-words text-xl font-semibold text-slate-900">{{ postStore.post.title || '—' }}</h2>
            <hr class="my-6 border-slate-100">
            <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Содержание</p>
            <p class="mt-2 whitespace-pre-wrap break-words text-base leading-relaxed text-slate-700">{{ postStore.post.content || '—' }}</p>
        </article>

        <nav
            v-if="postStore.posts.length > 1"
            class="rounded-2xl border border-slate-200 bg-white p-4 shadow-sm sm:p-6"
            aria-label="Навигация по публикациям"
        >
            <div class="flex flex-wrap items-center justify-between gap-3">
                <div>
                    <p class="text-[11px] font-semibold uppercase tracking-widest text-slate-400">Читать дальше</p>
                    <p class="mt-1 text-sm text-slate-500">Листайте посты <span class="hidden sm:inline">стрелками ← →</span></p>
                </div>
                <span class="rounded-full border border-zinc-200 bg-zinc-50 px-3 py-1.5 font-mono text-[11px] text-zinc-500">
                    {{ positionLabel }}
                </span>
            </div>

            <div class="mt-4 h-1 overflow-hidden rounded-full bg-zinc-100">
                <div
                    class="h-full rounded-full bg-gradient-to-r from-indigo-500 to-sky-400 transition-all duration-300"
                    :style="{ width: progress + '%' }"
                ></div>
            </div>

            <div class="mt-4 grid gap-3 sm:grid-cols-2">
                <router-link
                    v-if="prevPost"
                    :to="{ name: 'posts.show', params: { id: prevPost.id } }"
                    class="group flex min-w-0 items-center gap-3 rounded-xl border border-zinc-200 bg-white p-4 transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md hover:shadow-zinc-200/70"
                >
                    <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-zinc-100 text-zinc-500 transition group-hover:bg-indigo-100 group-hover:text-indigo-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                        </svg>
                    </span>
                    <span class="min-w-0">
                        <span class="block text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Предыдущий</span>
                        <span class="mt-0.5 block truncate text-sm font-medium text-zinc-800">{{ prevPost.title }}</span>
                    </span>
                </router-link>
                <div
                    v-else
                    class="flex min-w-0 items-center gap-3 rounded-xl border border-dashed border-zinc-200 p-4 text-zinc-400"
                    aria-disabled="true"
                >
                    <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-zinc-50">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M10.5 19.5 3 12m0 0 7.5-7.5M3 12h18" />
                        </svg>
                    </span>
                    <span class="text-sm">Это первый пост</span>
                </div>

                <router-link
                    v-if="nextPost"
                    :to="{ name: 'posts.show', params: { id: nextPost.id } }"
                    class="group flex min-w-0 items-center justify-end gap-3 rounded-xl border border-zinc-200 bg-white p-4 text-right transition hover:-translate-y-0.5 hover:border-indigo-300 hover:shadow-md hover:shadow-zinc-200/70"
                >
                    <span class="min-w-0">
                        <span class="block text-[11px] font-semibold uppercase tracking-widest text-zinc-400">Следующий</span>
                        <span class="mt-0.5 block truncate text-sm font-medium text-zinc-800">{{ nextPost.title }}</span>
                    </span>
                    <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-zinc-100 text-zinc-500 transition group-hover:bg-indigo-100 group-hover:text-indigo-600">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                    </span>
                </router-link>
                <div
                    v-else
                    class="flex min-w-0 items-center justify-end gap-3 rounded-xl border border-dashed border-zinc-200 p-4 text-right text-zinc-400"
                    aria-disabled="true"
                >
                    <span class="text-sm">Это последний пост</span>
                    <span class="grid size-9 shrink-0 place-items-center rounded-lg bg-zinc-50">
                        <svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8" class="size-4">
                            <path stroke-linecap="round" stroke-linejoin="round" d="M13.5 4.5 21 12m0 0-7.5 7.5M21 12H3" />
                        </svg>
                    </span>
                </div>
            </div>
        </nav>
    </div>
</template>
