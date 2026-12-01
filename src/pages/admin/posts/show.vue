<script setup>
defineOptions({
    name: 'Show'
})

import axios from 'axios';
import { onMounted, reactive, ref } from 'vue';
import { useRoute } from 'vue-router';

onMounted(()  => {
    getPost()
})

const post = reactive({})
const route = useRoute()

const getPost = function() {
    axios.get(`http://localhost:3000/post/${route.params.id}`)
        .then(res => Object.assign(post, res.data))
        .catch()
}

</script>

<template>
    <div>
        <p>POST</p>
        {{ post.title }}
        {{ post.content }}
    </div>
</template>

<style scoped>

</style>