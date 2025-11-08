<template>
  <TheHeader page="basket" title="ОФОРМЛЕНИЕ ЗАКАЗА"/>
  <TheOrder />
</template>

<script lang="ts">
import { defineComponent} from 'vue'
import TheHeader from '../components/blocks/TheHeader.vue';
import TheOrder from '../components/blocks/TheOrder.vue';

export default defineComponent({
  name: 'OrderPage',
  components: {
    TheHeader,
    TheOrder,
  },
  props: {},
  setup() {

  }
})
</script>

<style lang="scss" scoped>
</style>