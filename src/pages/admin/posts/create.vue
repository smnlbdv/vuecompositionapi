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
    <h2>CREATE POST</h2>
    <div class="flex flex-col mt-5">
        <input v-model="postStore.post.title" class="border border-gray-200 p-4 w-full" type="text" placeholder="title">
        <textarea v-model="postStore.post.content" class="border border-gray-200 p-4 w-full mt-2" placeholder="content"></textarea>
        <a @click.prevent="postStore.storePost" class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition mt-5 hover:bg-indigo-700 mb-2 w-fit" href="#">STORE POST</a>
    </div>
</template>

<style scoped>

</style>