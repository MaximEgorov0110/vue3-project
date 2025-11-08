<template>
  <div class="auth-container">
    <div class="auth-background"></div>
    <div class="auth-content">
      <component :is="currentForm" class="auth-form" />
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent} from 'vue'
import AuthForm from '../components/blocks/AuthForm.vue';
import RegForm from '../components/blocks/RegForm.vue';
import { useRoute } from 'vue-router';

export default defineComponent({
  name: 'AuthPage',
  components: {
    AuthForm,
    RegForm,
  },
  props: {},
  setup() {
    const route = useRoute();

    const currentForm = computed(() => {
      return route.path === '/registration' ? RegForm : AuthForm
    });
    
    return {
      currentForm
    };
  }
})
</script>

<style lang="scss" scoped>
.auth-container {
  position: relative;
  min-height: 100vh;
  display: flex;
  align-items: center;
  justify-content: center;
}

.auth-background {
  position: fixed;
  top: 0;
  left: 0;
  width: 100%;
  height: 100%;
  background-image: url('../assets/backgrounds/auth-page.jpg');
  background-size: cover;
  background-position: center;
  background-repeat: no-repeat;
  z-index: 0;
}

.auth-content {
z-index: 1;

}
</style>