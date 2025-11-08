<template>
  <main class="container">
    <Card 
      v-for="product in store.products.getAllProducts"
      :key="product.id"
      :id="product.id"
      :preview="product.preview"
      :title="product.title"
      :description="product.description"
      :price="product.price"
      :count="product.count"
      @add-to-cart="addToCart(product)"
    />
  </main>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
import { useStore } from '../../store/store'
import type { Product } from '../../store/modules/products';
import Card from '../elements/Card.vue';

export default defineComponent({
  name: 'TheMain',
  components: {
    Card,
  },
  setup() {
    const store = useStore();

    // Добавляем в корзину
    const addToCart = (product: Product) => {
      store.products.updateProductCount(product.id, product.count + 1);
      store.user.addOrUpdateProduct(product);
    };

    return { 
      store,
      addToCart
    };
  }
});
</script>

<style lang="scss" scoped>
main {
  display: flex;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
}
</style>