<template>
  <button><slot/></button>
</template>

<script lang="ts">
import { defineComponent, ref } from 'vue'

export default defineComponent({
  name: 'SelectButon',
  components: {},
  props: {},
  setup() {
    const count = ref(0)
    return { count }
  }
})
</script>

<style lang="scss" scoped>
button {
  width: 200px;
  height: 42px;
  border: 2px solid #D58C51;
  display: flex;
  align-items: center;
  justify-content: center;
  color: #D58C51;
  background: none;
  transition: 0.2s ease-in;
  font-size: 17px;
  font-weight: 400;
  cursor: pointer;

  &:hover {
    border: 2px solid #D58C51;
    background-color: #D58C51;
    color: #131313;
  }

  &:disabled {
    background-color: #D58C51;
    color: #131313;
    cursor: not-allowed;
    }
}
</style>