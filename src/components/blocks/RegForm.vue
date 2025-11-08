<template>
  <form @submit.prevent="handleSubmit" class="auth-form-content">
    <p class="switch-form">
      Уже есть аккаунт? 
      <router-link to="/auth">Войти</router-link>
    </p>

    <h2>РЕГИСТРАЦИЯ</h2>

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
        placeholder="Придумайте пароль"
        minlength="6"
      />
    </div>

    <div class="form-group">
      <input
        v-model="formData.confirmPassword"
        type="password"
        id="confirmPassword"
        required
        placeholder="Повторите пароль"
        minlength="6"
      />
    </div>

    <div class="form-group form-checkbox">
      <input 
        class="checkbox"
        type="checkbox"
        id="checkbox"
        v-model="formData.agreeUpdates"
        required
      >
      <label for="checkbox">Я согласен получать обновления на почту</label>
    </div>

        <!-- Сообщение об ошибке -->
    <div v-if="error" class="error-message">
      {{ error }}
    </div>

    <SelectButton 
      type="submit" 
      class="submit-btn"
    >
    Зарегистрироваться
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
  confirmPassword: string;
  agreeUpdates: boolean;
}

export default defineComponent({
  name: 'RegistrationForm',

  components: {
    SelectButton,
  },

  setup() {
    const router = useRouter();
    const userStore = useUserStore();

    const formData = reactive<FormData>({
      email: '',
      password: '',
      confirmPassword: '',
      agreeUpdates: false,
    });

    const isLoading = ref(false);
    const error = ref('');

    const handleSubmit = async () => {
      try {
        isLoading.value = true;
        error.value = '';

        // Валидация
        if (!formData.email.includes('@')) {
          throw new Error('Введите корректный email');
        }

        if (formData.password.length < 6) {
          throw new Error('Пароль должен содержать минимум 6 символов');
        }

        if (formData.password !== formData.confirmPassword) {
          throw new Error('Пароли не совпадают');
        }

        if (!formData.agreeUpdates) {
          throw new Error('Необходимо согласие на получение обновлений');
        }

        // Регистрация
        userStore.register(formData.email, formData.password);
        
        alert('Регистрация прошла успешно!')
        router.push('/auth');
        
      } catch (err) {
        error.value = err instanceof Error ? err.message : 'Произошла ошибка при регистрации';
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

.form-checkbox{
  flex-direction: row;
  align-items: center;

  & label {
    color: #555;
    font-size: 11px;
  }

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

.checkbox {
  appearance: none;
  -webkit-appearance: none;
  -moz-appearance: none;
  width: 20px;
  height: 20px;
  padding: 0;
  border: 2px solid #D58C51;
  border-radius: 50%;
  background: white;
  cursor: pointer;
  position: relative;
  transition: all 0.2s ease-in;

  &:checked {
    background-color: #D58C51;
  }

  &:checked::after {
    content: '';
  position: absolute;
  top: 50%;
  left: 50%;
  transform: translate(-50%, -50%);
  width: 8px;
  height: 8px;
  background: white;
  border-radius: 50%;
  }

  &:hover {
    background-color: #D58C51;
  }

  &:focus {
    outline: none;
  }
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
    margin-top: -17px;
    width: 100%;
    text-align: center;
    color: red;
    font-size: 11px;
    position: relative;
}
</style>