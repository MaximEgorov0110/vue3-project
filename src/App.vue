<template>
  <div :class="['app', { 'product-page': isProductPage }]">
    <router-view />
  </div>
</template>

<script>
import { computed } from 'vue'
import { useRoute } from 'vue-router'

export default {
  setup() {
    const route = useRoute()
    const isProductPage = computed(() => route.path.startsWith('/product/'))
    
    return { isProductPage }
  }
}
</script>


<style scoped>
.app {
background-color: #161516;
width: 100vw;
height: 100vh;
overflow-x: hidden;
}
.app.product-page {
  background-image: url('./assets/backgrounds/product-page.png');
  background-position: center;
  background-repeat: no-repeat;
  background-size: cover;
}
</style>
