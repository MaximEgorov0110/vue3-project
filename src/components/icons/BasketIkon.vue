<template>
    <svg width="24" height="24" viewBox="0 0 24 24" fill="none" xmlns="http://www.w3.org/2000/svg" class="cart-icon">
      <path d="M6 6L8 2H16L18 6" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-part"/>
      <path d="M4 6H20V19C20 20.1046 19.1046 21 18 21H6C4.89543 21 4 20.1046 4 19V6Z" stroke="#D58C51" stroke-width="1.5" class="cart-body"/>
      <path d="M8 10V17" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-handle"/>
      <path d="M16 10V17" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-handle"/>
      <path d="M12 10V17" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-handle"/>
      <path d="M3 6H21" stroke="#D58C51" stroke-width="1.5" stroke-linecap="round" class="cart-line"/>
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

.cart-icon:hover .cart-part,
.cart-icon:hover .cart-body,
.cart-icon:hover .cart-handle,
.cart-icon:hover .cart-line {
  stroke: #131313;
  transition: stroke 0.2s ease-in;
}
</style>