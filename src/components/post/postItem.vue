<script setup>
import { computed } from 'vue';
import DeletePost from './deletePost.vue';
import EditPost from './editPost.vue';
import FavoredPost from './favoredPost.vue';

const {post} = defineProps({
    post: {
        type: Object,
        required: true
    }
})

// Вариант 1
const emit = defineEmits(['editPost', 'deletePost'])

// Вариант 1
// Вариант 2 через $emit
const deletePost = function(post) {
    emit('deletePost', post)
}

const favoredBox = computed(() => post.is_favored ? 'border-sky-400' : 'border-gray-200 ')

</script>

<template>
    <div :class="[favoredBox, 'bg-white border p-4 mb-4 flex justify-between']">
        <div>
          <h3>Название поста: {{ post.title }}</h3>
          <p>Контент: {{ post.content }}</p>
        </div>
        <div>
            <EditPost :post="post"></EditPost>
            <DeletePost :post="post"></DeletePost>
            <FavoredPost :post="post"></FavoredPost>
        </div>
    </div>
</template>

<style scoped>

</style>