import { createApp } from 'vue'
import './assets/css/style.css'
import App from './App.vue'
import router from './router'
import { createPinia } from 'pinia'
import { useUserStore } from './store/modules/users'

const app = createApp(App)
const pinia = createPinia()

app.use(pinia) // Подключаем стор
app.use(router) // Подключаем роутер

const userStore = useUserStore();
userStore.initBasket();

app.mount('#app'); // Монтируем приложение