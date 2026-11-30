<script setup>
import axios from 'axios';
import { onMounted, ref } from 'vue';

onMounted(()  => {
    getPosts()
})

const posts = ref([])

const getPosts = function() {
    axios.get('http://localhost:3000/post')
        .then(res => posts.value.push(...res.data))
        .catch()
}

</script>

<template>
    <div>
        <p>POSTS</p>
        <div v-for="post in posts">
            <h3>{{ post.title }}</h3>
            <p>{{ post.content }}</p>
        </div>
    </div>
</template>

<style scoped>

</style>