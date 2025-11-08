<template>
  <div 
    v-if="!removeCard" 
    :class="['card', {
      'card-basket': isInBasket,
      'card-product': isProduct,
      'card-order': isOrder,
    }]"
    @click="!isOrder && goToProduct()"
  >
    <img v-if = "!isOrder" :src="preview" alt="" class="card__preview">

    <div class="card__inner">
      <h2 class="card__title">{{ title }}</h2>
      <p class="card__description">{{ description }}</p>
      <div class="card__footer" @click.stop>
        <div class="card__price">{{ formattedPrice }} ₽</div>

      <!-- Для карточки-страницы -->
        <template v-if="isProduct">
        <SelectButton 
        @click.stop="addToCart"
        :disabled="showCounter">
          {{ buttonText }}
        </SelectButton>
        </template>
      
      <!-- Для обычной карточки -->
        <template v-else>
        <ControlButton 
          v-if="!showCounter" 
          @click.stop="addToCart"
        />
        <div v-else class="counter-wrapper">
          <ControlButton 
            :isOrange="isInBasket" 
            isMinus 
            @click.stop="decreaseCount"
          />
          <span class="counter">{{ currentCount }}</span>
          <ControlButton 
            :isOrange="isInBasket" 
            @click.stop="increaseCount"
          />
          <ControlButton 
          v-if="isInBasket, isOrder"
          class="remove" 
          isRemove
          :isOrange="isInBasket"
          @click.stop="removeFromCart"
          />
        </div>
        </template>
      </div>
    </div>
  </div>
</template>

<script lang="ts">
import { computed, defineComponent, ref, watch } from 'vue'
import { useStore } from '../../store/store'
import ControlButton from '../ui/ControlButton.vue'
import { useRouter } from 'vue-router'
import SelectButton from '../ui/SelectButton.vue'

export default defineComponent({
  name: 'Card',
  components: {
    ControlButton,
    SelectButton,
  },
  props: {
    id: {
      type: Number,
      required: true,
    },
    preview: {
      type: String,
      required: true,
    },
    title: {
      type: String,
      required: true,
    },
    description: {
      type: String,
      default: '',
    },
    price: {
      type: Number,
      required: true,
    },
    count: {
      type: Number,
      default: 0,
    },
    isInBasket: { 
      type: Boolean, 
      default: false 
    },
    isProduct: {
      type: Boolean,
      default: false
    },
    isOrder: {
      type: Boolean,
      default: false
    },
  },
  emits: ['add-to-cart', 'remove-from-cart'],
  setup(props, { emit }) {
    const store = useStore()
    const router = useRouter()
    const removeCard = ref(false)

    // Узнаем количество товаров в корзине
    const currentCount = computed(() => {
      return store.user.getProductCount(props.id);
    });

    // показываем счетчик если этот товар в корзине
    const showCounter = computed(() => currentCount.value > 0)

        const buttonText = computed(() => {
          if (showCounter.value) {
            return 'Товар в корзине'
          } else {
            return 'В корзину'
          }
    });

    const goToProduct = () => {
      router.push(`/product/${props.id}`)
    }

    // Форматируем цену
    const formattedPrice = computed(() => {
      return new Intl.NumberFormat('ru-RU').format(props.price)
    })

    const addToCart = () => {
      emit('add-to-cart')
    }

    // Добавляем товар или изменяем количество
    const increaseCount = () => {
      store.user.addOrUpdateProduct({
        id: props.id,
        preview: props.preview,
        title: props.title,
        description: props.description,
        price: props.price,
        count: 1
      });
    };

    // уменьшаем количество
    const decreaseCount = () => {
      store.user.decreaseOrRemoveProduct(props.id);
    };

    // полностью удаляем товар
    const removeFromCart = () => {
      store.user.removeProductCompletely(props.id);
      store.products.updateProductCount(props.id, 0)
        console.log (store.products.items)
        // console.log (store.user.items)

    };


    return {
      currentCount,
      showCounter,
      removeCard,
      formattedPrice,
      goToProduct,
      addToCart,
      increaseCount,
      decreaseCount,
      removeFromCart,
      buttonText,
    }
  }
})
</script>

<style lang="scss" scoped>
.card {
  width: 312px;
  height: 552px;
  padding: 40px 20px;
  border: 1px solid #D58C51;
  display: flex;
  flex-direction: column;
  align-items: center;
  cursor: pointer;
  transition: box-shadow 0.3s ease;

    &:hover {
      box-shadow: inset 0 0 15px 3px #D58C51;
    }

  &__preview {
    width: 100%;
    margin-bottom: 30px;
  }

  &__inner {
    display: flex;
    flex-direction: column;
    width: 100%;
    height: 100%;
  }

  &__title {
    font-size: 17px;
    font-weight: 500;
    margin-bottom: 10px;
  }

  &__description {
    font-size: 14px;
    font-weight: 300;
    flex: 1;
  }

  &__footer {
    width: 100%;
    display: flex;
    align-items: center;
    justify-content: space-between;
    font-size: 17px;
    font-weight: 500;
  }

    // Стили для корзины
  &-basket {
    width: 100%;
    height: 150px;
    flex-direction: row;
    padding: 15px;
    border: none;
    transition: 0.3s ease-in;

    &:hover {
    box-shadow: inset 0 0 5px 2px #D58C51;
    }

    .card__preview {
      width: 132px;
      height: 132px;
      margin-bottom: 0;
    }

    .card__inner {
    display: flex;
    flex-direction: row;
    width: 100%;
    height: 100%;
  }

    .card__title {
      flex: 1;
      height: 100%;
      display: flex;
      align-items: center;
      padding-left: 20px;
    }

    .card__description {
      display: none;
    }

    .card__price {
    margin-right: 20px;
    color: #D58C51;
    }

    .counter {
      color: #D58C51;
    }

    .card__footer {
      width: fit-content;
      color: #D58C51;

      & .remove {
      margin-left: 50px;
      }
    }
  }

  // стили для карточки-страницы
  &-product {
    border: none;
    flex-direction: row;
    width: 100%;
    justify-content: center;
    gap: 140px;
    cursor: auto;

    &:hover {
      box-shadow: none;
    }

    .card__preview {
      max-width: 521px;
      max-height: 521px;
      margin-bottom: 0;
    }

    .card__inner {
        width: 40%;
    }

    .card__title {
      font-size: 30px;
      font-weight: 500;
      color: #D58C51;
      margin-bottom: 21px;
    }

    .card__description {
      font-size: 14px;
      font-weight: 400;
      margin-bottom: 34px;
      flex: 1;
    }

    .card__price {
      font-size: 22px;
      font-weight: 500;
    }
  }
  
  // Стили для заказа
  &-order {
    width: 100%;
    height: fit-content;
    flex-direction: row;
    padding: 5px;
    border: 1px solid #D58C51;
    cursor: auto;

    
    &:hover {
      box-shadow: none;
    }
    
    .card__preview {
      width: 132px;
      height: 132px;
      margin-bottom: 0;
    }
    
    .card__inner {
      display: flex;
    flex-direction: row;
    align-items: center;
    width: 100%;
    height: 100%;
  }
  
  .card__title {
    flex: 1;
    height: 100%;
    display: flex;
    align-items: center;
    padding-left: 20px;
    margin-bottom: 0;
  }
  
  .card__description {
    display: none;
  }
  
  .card__price {
    margin-right: 20px;
    // color: #D58C51;
  }
  
  .counter {
      // color: #D58C51;
    }
    
    .card__footer {
      width: fit-content;
      margin-right: 20px;
      
      & .remove {
        margin-left: 50px;

      }
    }
  }
}
  

.counter-wrapper {
  display: flex;
  align-items: center;
  gap: 8px;
}

.counter {
  min-width: 20px;
  text-align: center;
}
</style>