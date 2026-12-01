<script setup>
defineOptions({
    name: 'Index'
})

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
        <p>ADMIN POSTS</p>
    </div>
    <table class="w-full border border-gray-200">
        <thead>
            <tr>
                <th class="bg-white border-b border-gray-200 text-left p-2">ID</th>
                <th class="bg-white border-b border-gray-200 text-left p-2">TITLE</th>
                <th class="bg-white border-b border-gray-200 text-left p-2">CONTENT</th>
                <th class="bg-white border-b border-gray-200 text-left p-2">ACTIONS</th>
            </tr>
        </thead>
        <tbody>
            <tr v-for="post in posts">
                <td class="bg-white border-b border-gray-200 text-left p-2">{{ post.id  }}</td>
                <td class="bg-white border-b border-gray-200 text-left p-2">
                    <router-link :to="{name: 'admin.posts.show', params: {id: post.id}}">{{ post.title }}</router-link>
                </td>
                <td class="bg-white border-b border-gray-200 text-left p-2">{{ post.content }}</td>
                <td class="bg-white border-b border-gray-200 text-left p-2"></td>
            </tr>
        </tbody>
    </table>

</template>

<style scoped>

</style>