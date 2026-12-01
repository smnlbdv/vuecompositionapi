import axios from 'axios'
import { defineStore } from 'pinia'
import { useRoute } from 'vue-router'

export const usePostStore = defineStore('posts', {
  state: () => ({
    posts: [],
    post: {}
  }),
  getters: {
    doubleCount: (state) => state.count * 2,
  },
  actions: {
    getPosts() {
        axios.get('http://localhost:3000/post')
            .then(res => this.posts = res.data)
    },
    getPost() {
        axios.get(`http://localhost:3000/post/${useRoute().params.id}`)
        .then(res => this.post = res.data)
    },
    storePost() {
        axios.post('http://localhost:3000/post', this.post)
            .then((res) => console.log(res))
    },
    updatePost() {
        axios.patch(`http://localhost:3000/post/${this.post.id}`, this.post)
        .then(res => console.log(res))
    },
    deletePost (postId) {
        axios.delete(`http://localhost:3000/post/${postId}`)
            .then(res => {
                this.posts = this.posts.filter((item) => item.id !== res.data.id)
            })
    }

  },
})