<script setup>
import axios from 'axios';
import { reactive } from 'vue';

defineOptions({
    name: 'Create'
})

const post = reactive({
    title: '',
    content: ''
})

const storePost = function() {
    axios.post('http://localhost:3000/post', post)
        .then((res) => console.log(res))
}

</script>

<template>
    <h2>CREATE POST</h2>
    <div class="flex flex-col mt-5">
        <input v-model="post.title" class="border border-gray-200 p-4 w-full" type="text" placeholder="title">
        <textarea v-model="post.content" class="border border-gray-200 p-4 w-full mt-2" placeholder="content"></textarea>
        <a @click.prevent="storePost" class="rounded-md bg-indigo-600 px-4 py-2 text-sm font-medium text-white transition mt-5 hover:bg-indigo-700 mb-2 w-fit" href="#">STORE POST</a>
    </div>
</template>

<style scoped>

</style>