
import { createApp } from 'vue'
import App from './App.vue'
import router from './router/router'
import { createPinia } from 'pinia'
import '@/assets/main.css'
import '@/assets/fonts/style.css' 
import PrimeVue from 'primevue/config';
import Aura from '@primeuix/themes/aura';

const pinia = createPinia()


createApp(App).use(pinia).use(router).use(PrimeVue, {
    theme: {
        preset: Aura
    },
    license: 'eyJpZCI6IjI2N2FhNTJjLWQ2M2ItNDlhOS05NzM0LTRiNjAxMTUzZDYwOCIsInByb2R1Y3QiOiJwcmltZXVpIiwidGllciI6ImNvbW11bml0eSIsInR5cGUiOiJkZXYiLCJpYXQiOjE3OTYyODM0NDAsImV4cCI6MTgyNzgxOTQ0MH0.5Msr85eVcMJX16TSX-wv5sWQLa7Bu5hWX_kD4nnru54ld-mpO616V8ST2q_BJ-oTk56MVtaqQVqStksdT6VZDA'
}).mount('#app')
