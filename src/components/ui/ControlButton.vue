<template>
  <button :class="{
  'button': true,
  'button__minus': isMinus,
  'button__remove': isRemove,
  'button__orange': isOrange }">
  <span class="button__line"></span>
  </button>
</template>

<script lang="ts">
import { defineComponent} from 'vue'

export default defineComponent({
  name: 'ControlButton',
  components: {},
  props: {
    isRemove: {
      type: Boolean,
      default: false
    },
        isMinus: {
      type: Boolean,
      default: false
    },
        isOrange: {
      type: Boolean,
      default: false
    }
  },
  setup() {

  }
})
</script>

<style lang="scss" scoped>
.button {
  width: 30px;
  height: 30px;
  border: 1px solid #FFFFFF;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #FFFFFF;
  background: none;
  border-radius: 50%;
  transition: 0.2s ease-in;
  font-size: 25px;
  cursor: pointer;

  &:hover {
    border: 1px solid #D58C51;
    background-color: #D58C51;
  }

  &__line,  &__line::before {
    width: 12px;
    height: 2px;
    background-color: #FFFFFF;
    border-radius: 2px;
    }
    
  &__line {
    display: block;
    position: relative;
      width: 12px;
    height: 2px;
    background-color: #FFFFFF;
  
    &::before{
      content: '';
      position: absolute;
      transform: rotate(90deg);
      left: 0;
    }
  }

  &__remove {
  transform: rotate(45deg);
  }

  &__minus {
    .button__line::before {
      display: none;
    }
  }

    &__orange {
      border-color: #D58C51;
      
      .button__line, .button__line::before {
      background-color: #D58C51;
    }
    &:hover {
      .button__line, .button__line::before{
        background-color: #000000;
      }
    }
  }
}
</style>