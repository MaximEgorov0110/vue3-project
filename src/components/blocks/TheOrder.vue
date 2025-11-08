<template>
  <main class="container order">
    <div v-if="store.user.getBasketItems.length === 0" class="basket-empty">
      Корзина пуста
    </div>
    
    <form v-if="store.user.getBasketItems.length !== 0" class="order__form" id="order-form" @submit.prevent="submitOrder">
      <h3 style="margin-bottom: 15px; color: #D58C51;">Данные для заказа</h3>
      
      <div class="order__form-contacts">
        <div>
          <input v-model="formData.phone" type="tel" id="phone" placeholder="+79876543210" required>
          <div v-if="errors.phone" class="error">{{ errors.phone }}</div>
        </div>
        
        <div>
          <input v-model="formData.email" type="email" id="email" placeholder="mumu@nadne.ru" required>
          <div v-if="errors.email" class="error">{{ errors.email }}</div>
        </div>
      </div>
      
      <div class="order__form-address">
        <input v-model="formData.address" type="text" id="address" placeholder="Адрес доставки" required>
        <div v-if="errors.address" class="error">{{ errors.address }}</div>
      </div>
      
      <div class="order__form-checkbox">
        <div class="order__form-checkbox-input">
          <input v-model="formData.agree" type="checkbox" id="agree" required>
          <p>Я согласен на обработку персональных данных</p>
        </div>
        <div v-if="errors.agree" class="error">{{ errors.agree }}</div>
      </div>
    </form>
    
    <div class="order__list">
      <Card 
        v-for="item in store.user.getBasketItems"
        :key="item.id"
        :id="item.id"
        :preview="item.preview"
        :title="item.title"
        :description="item.description"
        :price="item.price"
        :count="item.count"
        :isOrder="true"
      />
    </div>
  </main>
  
  <section v-if="store.user.getBasketItems.length > 0" class="order__footer container">
    <p class="order__info">ЗАКАЗ НА СУММУ: <span>{{ store.user.allPriceProductsInBasket }} ₽</span></p>
    <SelectButton @click="submitOrder">
      Оформить
    </SelectButton>
  </section>
  
  <section v-else class="order__footer container">
    <p class="order__info">КОРЗИНА ПУСТА</p>
    <SelectButton @click="goToMain">К покупкам</SelectButton>
  </section>
</template>

<script lang="ts">
import { defineComponent, reactive, ref } from 'vue';
import { useStore } from '../../store/store';
import Card from '../elements/Card.vue';
import SelectButton from '../ui/SelectButton.vue';
import router from '../../router';

export default defineComponent({
  name: 'TheBasket',
  components: {
    Card,
    SelectButton,
  },
  setup() {
    const store = useStore();

// Данные формы
const formData = reactive({
  phone: '',
  email: '',
  address: '',
  agree: false
});

// Ошибки валидации
const errors = reactive({
  phone: '',
  email: '',
  address: '',
  agree: ''
});

const goToMain = () => {
  router.push('/main');
};

// Валидация формы
const validateForm = () => {
  let isValid = true;
  
  // Очищаем ошибки
  Object.assign(errors, {
    phone: '',
    email: '',
    address: '',
    agree: ''
  });
  
  // Валидация телефона
  const phoneRegex = /^(\+7|8|7)?[\s\-]?\(?[0-9]{3}\)?[\s\-]?[0-9]{3}[\s\-]?[0-9]{2}[\s\-]?[0-9]{2}$/;
  if (!phoneRegex.test(formData.phone.replace(/\D/g, ''))) {
    errors.phone = 'Введите корректный номер телефона';
    isValid = false;
  }
  
  // Валидация email
  const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
  if (!emailRegex.test(formData.email)) {
    errors.email = 'Введите корректный email';
    isValid = false;
  }
  
  // Валидация адреса
  if (formData.address.trim().length < 5) {
    errors.address = 'Введите адрес доставки';
    isValid = false;
  }
  
  // Валидация согласия
  if (!formData.agree) {
    errors.agree = 'Необходимо ваше согласие';
    isValid = false;
  }
    return isValid;
};

    // Отправка заказа
    const submitOrder = async () => {
      if (!validateForm()) {
        return;
      }

      try {
        const orderData = {
          user: {
            phone: formData.phone,
            email: formData.email,
            address: formData.address
          },
          products: store.user.getBasketItems.map(item => ({
            id: item.id,
            title: item.title,
            price: item.price,
            quantity: item.count,
            total: item.price * item.count
          })),
          totalAmount: store.user.allPriceProductsInBasket,
          agreement: formData.agree,
          orderDate: new Date().toISOString()
        };
        
        // Выводим заказ в консоль
        alert('Заказ успешно оформлен!\nДанные отправлены в консоль');
        console.log('Данные заказа:', orderData);
        
        // Очищаем корзину после успешного заказа
        store.user.clearBasket();
        
      } catch {
        alert('Произошла ошибка при оформлении заказа. Попробуйте еще раз.');
      } finally {
        router.push('/main');
      }
    };

    return { 
      store,
      goToMain,
      formData,
      errors,
      submitOrder
    };
  }
});
</script>

<style lang="scss" scoped>
main {
  display: flex;
  flex-direction: column;
  justify-content: center;
  flex-wrap: wrap;
  gap: 20px;
  margin-bottom: 50px;

  & .basket-empty {
    height: calc(100vh - 170px - 100px);
    display: flex;
    align-items: center;
    justify-content: center;
    color: #D58C51;
    letter-spacing: 10px;
  }
}

.order {

  &__list {
  height: calc(100vh - 650px);
  display: flex;
  flex-direction: column;
  }

  &__form {
  width: 100%;
  display: flex;
  align-items: center;
  flex-direction: column;
  gap: 50px;
  width: 850px;
  margin: 0 auto 100px auto;

  &-address {
  width: 100%;
  display: flex;
  flex-direction: column;
  align-items: center;
  }

  & input {
  background-color: #161516;
  border: none;
  border-bottom: 2px solid #D58C51;
  width: 100%;
  text-align: center;
  font-size: 20px;
  }

  &-contacts {
  display: flex;
  justify-content: center;
  align-items: center;
  gap: 50px;

    & div {
    width: 400px;
    display: flex;
    flex-direction: column;
    align-items: center;
    }
  }

    &-checkbox {
      display: flex;
      flex-direction: column;
      align-items: center;
      width: 100%;
      justify-content: center;
      gap: 5px;
      right: 0;
      left: 0;

      &-input {
      display: flex;
      width: 100%;
      gap: 30px;
      justify-content: center;
      align-items: center;
      }
    
      & input {
      width: fit-content;
      }
    }
  }

  &__footer {
    position: fixed;
    bottom: 0;
    right: 0;
    left: 0;
    padding: 25px 10px;
    display: flex;
    align-items: center;
    justify-content: space-between;
    border-top: 2px solid #D58C51;
    
    &__info {
      font-size: 26px;
      font-weight: 400;
      
      & span {
        color: #D58C51;
        font-size: 26px;
      }
    }
  }
}
</style>