<script setup>
import { useRoute} from 'vue-router';
import AdminLayout from './layouts/AdminLayout.vue';
import ClientLayout from './layouts/ClientLayout.vue';
import { computed } from 'vue';


defineOptions({
  name: 'App'
})

const route = useRoute()
const isAdmin = computed(() => route.name?.split('.')[0] === 'admin' ?? false)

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
