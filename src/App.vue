<script setup>
import { computed, reactive, ref, watch } from 'vue';

const posts = ref([])
const errors = ref([])
const isModal = ref(false)
const infoPost = reactive({
  title: '',
  content: ''
})
const editedPost = reactive({
  title: '',
  content: ''
})


const postData = function() {
  if(isNotValidated()) return
  posts.value.unshift({
    title: infoPost.title,
    content: infoPost.content
  })
  Object.assign(infoPost, {
    title: '',
    content: ''
  })
}

const editPost = function(post) {
  isModal.value = true
  Object.assign(editedPost, {
    index: posts.value.indexOf(post),
    title: post.title,
    content: post.content
  })  
}

const updatePost = function() {
  Object.assign(posts.value[editedPost.index], {
    title: editedPost.title,
    content: editedPost.content
  })
  isModal.value = false
}

const deletePost = function(post) {
  posts.value = posts.value.filter(postItem => postItem !== post)
}

const closeModal = function() {
  isModal.value = false
}

const isNotValidated = function() {
  errors.value = []
  if (infoPost.title === '') {
    errors.value.push('The title field required')
  }
  if (infoPost.content === '') {
    errors.value.push('The content field required')
  }
  return errors.value.length > 0
}

watch(infoPost, () => {
  errors.value = []
})

</script>

<template>
  <!-- модальное окно -->
  <div v-show="isModal" class="modal-shadow" @click.self="closeModal">
    <div class="modal bg-white border border-gray-200 p-4 mb-4">
      <h2 class="mb-5">Редактирование поста</h2>
      <div class="mb-4">
        <input v-model="editedPost.title" type="text" placeholder="title" class="p-4 border border-gray-200 w-full">
      </div>
      <div class="mb-4">
        <textarea v-model="editedPost.content" placeholder="content" class="p-4 border border-gray-200 w-full"></textarea>
      </div>
      <div>
        <a @click="updatePost" class="inline-block px-3 py-3 bg-sky-600 border border-sky-700 text-white" href="#">Save</a>
      </div>
    </div>
  </div>
  <!-- блок добавление постов -->
  <div class="w-1/2 mx-auto p-4 flex flex-col ">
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
      <div v-for="error in errors" class="text-red-600">
        {{ error }}
      </div>
    </div>
    <div>
      <div v-for="(post, index) in posts" class="bg-white border border-gray-200 p-4 mb-4 flex justify-between">
        <div>
          <h3>Название поста: {{ post.title }}</h3>
          <p>Контент: {{ post.content }}</p>
        </div>
        <div>
          <svg @click="editPost(post)" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-green-600 cursor-pointer">
            <path stroke-linecap="round" stroke-linejoin="round" d="m16.862 4.487 1.687-1.688a1.875 1.875 0 1 1 2.652 2.652L10.582 16.07a4.5 4.5 0 0 1-1.897 1.13L6 18l.8-2.685a4.5 4.5 0 0 1 1.13-1.897l8.932-8.931Zm0 0L19.5 7.125M18 14v4.75A2.25 2.25 0 0 1 15.75 21H5.25A2.25 2.25 0 0 1 3 18.75V8.25A2.25 2.25 0 0 1 5.25 6H10" />
          </svg>
          <svg @click="deletePost(post)" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24" stroke-width="1.5" stroke="currentColor" class="size-6 text-red-600 cursor-pointer">
            <path stroke-linecap="round" stroke-linejoin="round" d="m14.74 9-.346 9m-4.788 0L9.26 9m9.968-3.21c.342.052.682.107 1.022.166m-1.022-.165L18.16 19.673a2.25 2.25 0 0 1-2.244 2.077H8.084a2.25 2.25 0 0 1-2.244-2.077L4.772 5.79m14.456 0a48.108 48.108 0 0 0-3.478-.397m-12 .562c.34-.059.68-.114 1.022-.165m0 0a48.11 48.11 0 0 1 3.478-.397m7.5 0v-.916c0-1.18-.91-2.164-2.09-2.201a51.964 51.964 0 0 0-3.32 0c-1.18.037-2.09 1.022-2.09 2.201v.916m7.5 0a48.667 48.667 0 0 0-7.5 0" />
          </svg>
        </div>
      </div>
    </div>
  </div>

</template>

<style scoped>
  .modal-shadow {
    width: 100%;
    height: 100%;
    position: fixed;
    background-color: rgba(0, 0, 0, 0.259);
    display: flex;
    justify-content: center;
    align-items: center;
  }
  .modal {
    width: 50%;
  }
</style>
