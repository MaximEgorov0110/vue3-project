<template>
  <TheHeader page="main" title="НАША ПРОДУКЦИЯ"/>
  <TheMain />
</template>

<script lang="ts">
import { defineComponent} from 'vue'
import TheHeader from '../components/blocks/TheHeader.vue';
import TheMain from '../components/blocks/TheMain.vue';

export default defineComponent({
  name: 'MainPage',
  components: {
    TheHeader,
    TheMain,
  },
  props: {},
  setup() {

  }
})
</script>

<style lang="scss" scoped>
</style>