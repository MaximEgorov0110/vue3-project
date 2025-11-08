<template>
  <main class="container">
    <div v-if="store.user.getBasketItems.length === 0" class="basket-empty">
      Корзина пуста
    </div>
    <Card 
      v-for="item in store.user.getBasketItems"
      :key="item.id"
      :id="item.id"
      :preview="item.preview"
      :title="item.title"
      :description="item.description"
      :price="item.price"
      :count="item.count"
      :isInBasket="true"
      />
      <!-- @remove-from-cart="removeFromBasket(item.id)" -->
  </main>
  <section v-if="store.user.getBasketItems.length > 0" class="order container">
    <p class="order__info">ЗАКАЗ НА СУММУ: <span>{{ store.user.allPriceProductsInBasket }} ₽</span></p>
    <SelectButton @click="goToOrder">Оформить заказ</SelectButton>
  </section>
  <section v-else class="order container">
    <p class="order__info">КОРЗИНА ПУСТА</p>
    <SelectButton @click="goToMain">К покупкам</SelectButton>
  </section>
</template>

<script lang="ts">
import { defineComponent } from 'vue';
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

    const goToMain = () => {
      router.push('/main');
    };

    const goToOrder = () => {
      router.push('/order')
    }

    return { 
      store,
      goToMain,
      goToOrder,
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
  margin-bottom: 130px;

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
position: fixed;
bottom: 0;
right: 0;
left: 0;
padding: 25px 10px;
display: flex;
align-items: center;
justify-content: space-between;
border-top: 2px solid #D58C51;
background-color: #161516;

  &__info {
  font-size: 26px;
  font-weight: 400;

    & span {
    color: #D58C51;
    font-size: 26px;
    }
  }
}
</style>