<script setup>
import { computed, reactive, ref } from 'vue';

  let title = ref('My site!')
  const person = {
    name: 'Semen',
    age: 22
  }
  const infoPost = reactive({
    title: '',
    content: ''
  })
  const posts = ref([])

  // say hello
  const sayHello = function() {
    title.value = 'Helllllooooooooo!'
  }
  const postData = function() {
    posts.value.unshift({
      title: infoPost.title,
      content: infoPost.content
    })
    Object.assign(infoPost, {
      title: '',
      content: ''
    })
  }

</script>

<template>

  <div class="w-1/2 mx-auto p-4 flex flex-col ">
    <div>
      {{ title }}
    </div>
    <div>
      {{ person.name }}
    </div>
    <div>
      {{ person.age }}
    </div>
    
    <button class="text-left" type="button" @click="sayHello">Поздороваться</button>

    <div class="bg-white border border-gray-200 p-4 mb-4">
      <div class="mb-4">
        <input v-model="infoPost.title" type="text" placeholder="title" class="p-4 border border-gray-200 w-full">
      </div>
      <div class="mb-4">
        <textarea v-model="infoPost.content" placeholder="content" class="p-4 border border-gray-200 w-full"></textarea>
      </div>
      <div>
        <a @click.prevent="postData" class="inline-block px-3 py-3 bg-sky-600 border border-sky-700 text-white" href="#">Store Post</a>
      </div>

    </div>

    <div>
      <div v-for="post in posts" class="bg-white border border-gray-200 p-4 mb-4">
        <h3>Название поста: {{ post.title }}</h3>
        <p>Контент: {{ post.content }}</p>
      </div>
    </div>

  </div>

</template>

<style scoped>

</style>
