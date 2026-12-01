<script setup>
import axios from 'axios';
import { onMounted, reactive } from 'vue';
import { useRoute } from 'vue-router';

defineOptions({
    name: 'Edit'
})

onMounted(() => {
    getPost()
})

const post = reactive({
    title: '',
    content: ''
})

const route = useRoute()

const getPost = function() {
    axios.get(`http://localhost:3000/post/${route.params.id}`)
        .then(res => Object.assign(post, res.data))
        .catch()
}

const updatePost = function() {
    axios.patch(`http://localhost:3000/post/${route.params.id}`, post)
        .then(res => console.log(res))
}

</script>

<template>
    <h2>EDIT POST</h2>
    <div class="flex flex-col mt-5">
        <input v-model="post.title" class="border border-gray-200 p-4 w-full" type="text" placeholder="title">
        <textarea v-model="post.content" class="border border-gray-200 p-4 w-full mt-2" placeholder="content"></textarea>
        <a @click.prevent="updatePost" class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition mt-5 hover:bg-indigo-700 mb-2 w-fit" href="#">UPDATE POST</a>
    </div>
</template>

<style scoped>

</style>