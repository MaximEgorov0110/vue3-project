<template>
  <form @submit.prevent="handleSubmit" class="auth-form-content">
    <p class="switch-form">
      Нет аккаунта? 
      <router-link to="/registration">Зарегистрироваться</router-link>
    </p>

    <h2>ВХОД</h2>

    <div class="form-group">
      <input
        v-model="formData.email"
        type="email"
        id="email"
        required
        placeholder="Email"
      />
    </div>

    <div class="form-group">
      <input
        v-model="formData.password"
        type="password"
        id="password"
        required
        placeholder="Пароль"
      />
    </div>

    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <SelectButton 
      type="submit" 
      class="submit-btn"
    >
      Войти
    </SelectButton>

  </form>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue';
import { useRouter } from 'vue-router';
import SelectButton from '../ui/SelectButton.vue';
import { useUserStore } from '../../store/modules/users';

interface FormData {
  email: string;
  password: string;
}

export default defineComponent({
  name: 'AuthForm',

  components: {
    SelectButton,
  },

  setup() {
    const router = useRouter();
    const userStore = useUserStore();

    const formData = reactive<FormData>({
      email: '',
      password: ''
    });

    const isLoading = ref(false);
    const error = ref('');

    const handleSubmit = async () => {
      try {
        isLoading.value = true;
        error.value = '';

        // Логин
        userStore.login(formData.email, formData.password);

        alert('Вход успешен!')
        // Переход на главную страницу
        router.push('/');
        
      } catch (err) {
        error.value = 'Неверный email или пароль';
      } finally {

      }
    };

    return {
      formData,
      handleSubmit,
      isLoading,
      error
    };
  }
});
</script>

<style lang="scss" scoped>
.auth-form-content {
    display: flex;
    flex-direction: column;
    position: relative;
    padding: 15px 30px;
    height: 360px;
    width: 460px;
    background-color: #FFFFFF;
    color: #161516;
}

h2 {
    color: #161516;
    font-size: 32px;
    margin-bottom: 20px;
    text-align: center;
    font-weight: 600;
}

.form-group {
  display: flex;
  flex-direction: column;
  gap: 5px;
  margin-bottom: 15px;
}

input {
  width: 100%;
  border-radius: 20px;
  padding: 10px 18px;
  border: 2px solid #D58C51;
  color: #161516;
  transition: all 0.2s ease-in;
}

input:hover {
  background-color: #D58C51;
}

input:focus {
  outline: none;
  background-color: #D58C51;
}

.submit-btn {
      margin: auto auto 0 auto;
}

.switch-form {
      display: block;
      height: max-content;
      text-align: right;
      color: #161516;
      margin-bottom: 13px;
      font-size: 11px;
      font-weight: 300;

}

.switch-form a {
  color: #D58C51;
  text-decoration: none;
}

.switch-form a:hover {
  text-decoration: underline;
}

.error-message {
    width: 100%;
    text-align: center;
    color: red;
    font-size: 11px;
    position: relative;
}
</style>