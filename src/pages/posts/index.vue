<script setup>
import { usePostStore } from '@/stores/post';
import { onMounted, ref } from 'vue';

onMounted(()  => {
    postStore.getPosts()
})

const postStore = usePostStore()

</script>

<template>
    <div>
        <p>POSTS</p>
        <div v-for="post in postStore.posts">
            <h3>{{ post.title }}</h3>
            <p>{{ post.content }}</p>
        </div>
    </div>
</template>

<style scoped>

</style>