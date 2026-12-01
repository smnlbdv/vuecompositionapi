<script setup>
defineOptions({
    name: 'AdminLayout'
})
</script>

<template>

    <div>
        <header class="text-center pb-5">ADMIN LAYOUT</header>
        <section class="flex">
            <aside class="bg-gray-500 h-100 w-1/4 text-white">
                <router-link class="bg-gray-400 border-b border border-gray-200 block p-2" :to="{name: 'admin.dashboard.index'}">DASHBOARD</router-link>
                <router-link class="bg-gray-400 border-b border border-gray-200 block p-2" :to="{name: 'admin.posts.index'}">POSTS</router-link>
            </aside>

            <article class="bg-gray-50 w-3/4 p-4">
                <slot />
            </article>
        </section>
    </div>


</template>

<style scoped>

</style>