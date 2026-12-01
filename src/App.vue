<script setup>
import { useRoute, useRouter } from 'vue-router';
import AdminLayout from './layouts/AdminLayout.vue';
import ClientLayout from './layouts/ClientLayout.vue';
import { ref } from 'vue';

defineOptions({
  name: 'App'
})

const isAdmin = ref(false)
const router = useRouter()
const route = useRoute()

router.isReady().then(() => {
  isAdmin.value = route.name.split('.')[0] === 'admin'
})

</script>

<template>
  
  <AdminLayout v-if="isAdmin">
    <router-view></router-view>
  </AdminLayout>
  <ClientLayout v-else>
     <router-view></router-view>
  </ClientLayout>

</template>

<style scoped>

</style>
