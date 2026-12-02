import { http } from '@/api/http'
import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'

const route = useRoute()

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: [],
    post: {},
  }),
  actions: {
    getPosts() {
        http.get('/post')
            .then(res => this.posts = res.data)
    },
    getPost() {
        http.get(`/post/${useRoute().params.id}`)
        .then(res => this.post = res.data)
    },
    storePost() {
        http.post('/post', this.post)
            .then((res) => console.log(res))
    },
    updatePost() {
        http.patch(`/post/${this.post.id}`, this.post)
        .then(res => console.log(res))
    },
    deletePost (postId) {
        http.delete(`/post/${postId}`)
            .then(res => {
                this.posts = this.posts.filter((item) => item.id !== res.data.id)
            })
    }
  },
})