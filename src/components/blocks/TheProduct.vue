<template>
  <div class="product container" >
    <Card v-if="product" 
      :id="product.id"
      :preview="product.preview"
      :title="product.title"
      :description="product.description"
      :price="product.price"
      :count="product.count"
      :isProduct="true"
      @add-to-cart="addToCart"
    />
    <div v-else class="non-existent container">
      Товар не найден
    </div>
  </div>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useRoute } from 'vue-router'
import { useStore } from '../../store/store'
import Card from '../elements/Card.vue'
import type { Product } from '../../store/modules/products';


export default defineComponent({
  name: 'TheProduct',
  components: {
    Card,
  },
  setup() {
    const route = useRoute()
    const store = useStore();


    // Получаем ID товара из адресной строки
    const productId = Number(route.params.id)
    
    // Находим товар в сторе для отрисовки
    const product = computed(() => store.products.getProductById(productId))

    // Добавляем в корзину
    const addToCart = () => {
      if (product.value) {
        store.user.addOrUpdateProduct({
          ...product.value,
          count: 1
        })
        store.products.updateProductCount(productId, 1)
      }
    }

    return {
      product,
      addToCart
    }
  }
})
</script>

<style lang="scss" scoped>
.product {
  display: flex;
  align-items: center;
  height: calc(100vh - 200px);

  .non-existent {
    text-align: center;
    font-size: 32px;
  }
}
</style>