<template>
  <button>
    <BackIkon v-if="type === 'back'" />
    <BasketIkon v-else-if="type === 'basket'" />
    <slot v-else></slot>
  </button>
</template>

<script lang="ts">
import { defineComponent } from 'vue'
import BasketIkon from '../icons/BasketIkon.vue';
import BackIkon from '../icons/BackIkon.vue';

export default defineComponent({
  name: 'HeaderControlButton',
  components: {
  BasketIkon,
  BackIkon,
  },
  props: {
    type: {
      type: String,
      default: '',
    }
  },


  setup() {

  }
})
</script>

<style lang="scss" scoped>
button {
  width: 50px;
  height: 50px;
  border: 1px solid #D58C51;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #D58C51;
  background: none;
  border-radius: 50%;
  transition: 0.2s ease-in;
  font-size: 25px;
  cursor: pointer;
  padding: 0;

  &:hover {
    border: 1px solid #D58C51;
    background-color: #D58C51;
    color: #131313;
  }
}

</style>