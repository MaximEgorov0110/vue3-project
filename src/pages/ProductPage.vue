<template>
    <TheHeader page="product" title="ТОВАР"/>
    <TheProduct />
</template>

<script lang="ts">
import { defineComponent} from 'vue'
import TheHeader from '../components/blocks/TheHeader.vue';
import TheProduct from '../components/blocks/TheProduct.vue';

export default defineComponent({
  name: 'BasketPage',
  components: {
    TheHeader,
    TheProduct
  },
  props: {},
  setup() {

  }
})
</script>

<style lang="scss" scoped>
</style>