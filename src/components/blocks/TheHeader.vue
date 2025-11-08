<template>
  <header class="container header">
    <HeaderControlButton 
      v-if="page !== 'main'" 
      type="back" 
      @click="goBack" 
    />
    <h2 class="header__title">{{title}}</h2>
    <div class="header__menu">
      <div v-if="page !== 'basket'" class="header__menu-info">{{ formattedProductCount }}<br/>
{{ formattedPrice }}</div>
      <HeaderControlButton 
        v-if="page !== 'basket'" 
        type="basket" 
        @click="goToBasket" 
      />
      <SelectButton @click="handleLogout">Выйти</SelectButton>
    </div>
  </header>
</template>

<script lang="ts">
import { defineComponent, computed } from 'vue'
import { useRouter } from 'vue-router'
import { useStore } from '../../store/store'
import SelectButton from '../ui/SelectButton.vue'
import HeaderControlButton from '../ui/HeaderControlButton.vue'
import { useUserStore } from '../../store/modules/users';

export default defineComponent({
  name: 'TheHeader',
  components: {
    SelectButton,
    HeaderControlButton,
  },
  props: {
    page: {
      type: String,
      default: '',
    },
    title: {
      type: String,
      default: '',
    },
  },
  setup() {
    const router = useRouter()
    const store = useStore()


    const goToBasket = () => {
      router.push('/basket')
    }

    const goBack = () => {
      router.back()
    }

    const handleLogout = () => {
      store.user.logout();
      router.push('/auth');
    };

    const countProductsInBasket = computed(() => store.user.countProductsInBasket)

        const formattedProductCount = computed(() => {
      const count = countProductsInBasket.value
      if (count > 0) {
        return `${count} ${getProductWordForm(count)}`
      } else {
        return 'Корзина пуста'
      }
    })

        const getProductWordForm = (count: number) => {
      const lastDigit = count % 10
      const lastTwoDigits = count % 100
      
      if (lastTwoDigits >= 11 && lastTwoDigits <= 19) return 'товаров'
      if (lastDigit === 1) return 'товар'
      if (lastDigit >= 2 && lastDigit <= 4) return 'товара'
      return 'товаров'
    }

    const allPriceProductsInBasket = computed(() => store.user.allPriceProductsInBasket)
    const formattedPrice = computed(() => {
      if (store.user.allPriceProductsInBasket > 0) {
        return `на сумму ${new Intl.NumberFormat('ru-RU').format(allPriceProductsInBasket.value)} ₽`
      } else {
        return ''
      }
    })

    return {
      goToBasket,
      goBack,
      formattedProductCount,
      formattedPrice,
      handleLogout
    }
  }
})
</script>

<style lang="scss" scoped>
.header {  
  display: flex;
  align-items: center;
  justify-content: space-between;
  padding-top: 50px;
  padding-bottom: 50px;
  margin-bottom: 25px;

  &__title {
    font-size: 32px;
    font-weight: 800;
  }

  &__menu {
    display: flex;
    align-items: center;
    gap: 20px;

    &-info {
      text-align: right;
      font-size: 17px;
      font-weight: 500;
      line-height: 120%;
    }
  }
}
</style>