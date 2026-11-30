<script setup>
import { computed, provide, reactive, ref, watch } from 'vue';
import PostItem from './components/post/postItem.vue';

// 1.Options
// 2.Hook
// 3.Data
// 4.Computed
// 5.Provide/inject
// 6.Method
// 7.Watch

const posts = ref([])
const errors = ref([])
const isModal = ref(false)
const fileInput = ref(null)
const infoPost = reactive({
  title: '',
  content: '',
  is_favored: false
})
const editedPost = reactive({
  title: '',
  content: ''
})
const favoredPosts = computed(() => posts.value.filter(postItem => postItem.is_favored === true))

provide('posts', posts)
provide('editedPost', editedPost)
provide('isModal', isModal)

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
  fileInput.value.value = null
}

const updatePost = function() {
  Object.assign(posts.value[editedPost.index], {
    title: editedPost.title,
    content: editedPost.content
  })
  isModal.value = false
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
        <input  ref="fileInput" type="file" class="p-4 border border-gray-200 w-full">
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
    <div class="flex">
      <div class="w-1/2 mr-4">
        <PostItem v-for="post in posts" :post="post" @edit-post="editPost"></PostItem>
      </div>
      <div class="w-1/2">
        <PostItem v-for="post in favoredPosts" :post="post"></PostItem>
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
