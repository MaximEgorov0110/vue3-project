<template>
  <TheHeader page="basket" title="КОРЗИНА С ВЫБРАННЫМИ ТОВАРАМИ"/>
  <TheBasket />
</template>

<script lang="ts">
import { defineComponent} from 'vue'
import TheHeader from '../components/blocks/TheHeader.vue';
import TheBasket from '../components/blocks/TheBasket.vue';

export default defineComponent({
  name: 'BasketPage',
  components: {
    TheHeader,
    TheBasket,
  },
  props: {},
  setup() {

  }
})
</script>

<style lang="scss" scoped>
</style>