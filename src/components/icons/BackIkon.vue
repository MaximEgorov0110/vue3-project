<template>
    <svg  width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="cart-icon">
      <path d="M15 18L9 12L15 6" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-part"/>
    </svg>
</template>

<script lang="ts">
import { defineComponent } from 'vue'

export default defineComponent({
  name: 'BasketIkon',
  props: {
    
  },
  setup() {

  }
})
</script>

<style lang="scss" scoped>
.cart-icon {
  width: 50px;
  height: 50px;
  padding: 14px;
  background: none;
  border-radius: 50%;

}

.cart-icon:hover .cart-part {
  stroke: #131313;
  transition: stroke 0.2s ease-in;
}
</style>