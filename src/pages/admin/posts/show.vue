<script setup>
defineOptions({
    name: 'Show'
})

import { usePostStore } from '@/stores/post';
import { onMounted, reactive, ref } from 'vue';

onMounted(()  => {
    postStore.getPost()
})

const postStore = usePostStore()

</script>

<template>
    <div>
        <p>POST</p>
        {{ postStore.post.title }}
        {{ postStore.post.content }}
    </div>
</template>

<style scoped>

</style>