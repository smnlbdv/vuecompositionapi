import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(),
    routes: [
        {
            path: '/admin/dashboard',
            component: () =>  import ('@/pages/admin/dashboard/index.vue')
        },
        {
            path: '/admin/posts',
            component: () => import ('@/pages/admin/posts/index.vue')
        },
        {
            path: '/dashboard',
            component: () =>  import ('@/pages/dashboard/index.vue')
        },
        {
            path: '/posts',
            component: () => import ('@/pages/posts/index.vue')
        }
    ]
}) 

export default router