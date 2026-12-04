import { useAuthStore } from "@/stores/auth";
import { createRouter, createWebHistory } from "vue-router";

const router = createRouter({
    history: createWebHistory(import.meta.env.BASE_URL),
    routes: [
        {   
            path: '/',
            redirect: { 
                name: 'posts.index',
                component: () =>  import ('@/pages/posts/index.vue')
            }
        },
        {
            path: '/admin/dashboard',
            component: () =>  import ('@/pages/admin/dashboard/index.vue'),
            name: 'admin.dashboard.index',
            meta: { requiresAuth: true }
        },
        {
            path: '/admin/posts',
            component: () => import ('@/pages/admin/posts/index.vue'),
            name: 'admin.posts.index',
            meta: { requiresAuth: true }
        },
        {
            path: '/admin/posts/create',
            component: () => import ('@/pages/admin/posts/create.vue'),
            name: 'admin.posts.create',
            meta: { requiresAuth: true }
        },
        {
            path: '/admin/posts/:id',
            component: () => import ('@/pages/admin/posts/show.vue'),
            name: 'admin.posts.show',
            meta: { requiresAuth: true }
        },
        {
            path: '/admin/posts/:id/edit',
            component: () => import ('@/pages/admin/posts/edit.vue'),
            name: 'admin.posts.edit',
            meta: { requiresAuth: true }
        },
        {
            path: '/login',
            component: () => import ('@/pages/auth/login.vue'),
            name: 'auth.login'
        },
        {
            path: '/register',
            component: () => import ('@/pages/auth/register.vue'),
            name: 'auth.register'
        },
        {
            path: '/posts',
            component: () => import ('@/pages/posts/index.vue'),
            name: 'posts.index'
        },
        {
            path: '/posts/:id',
            component: () => import ('@/pages/posts/show.vue'),
            name: 'posts.show'
        },
        // { 
        //     path: '/:pathMatch(.*)*',
        //     name: 'not-found', component: () => import('@/pages/NotFound.vue')
        // }
    ]
}) 

router.beforeEach((to) => {
    const authStore = useAuthStore()
    const requiresAuth = to.matched.some((route) => route.meta.requiresAuth)

    if (requiresAuth && !authStore.isAuthenticated) {
        return {
            name: 'auth.login',
            query: { redirect: to.fullPath },
        }
    }

    if ((to.name === 'auth.login' || to.name === 'auth.register') && authStore.isAuthenticated) {
        return { name: 'admin.dashboard.index' }
    }

    return true
})

export default router