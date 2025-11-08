import { defineStore } from 'pinia';
import type { Product } from './products';

interface User {
  email: string;
  password: string;
  basket: Product[];
}

export const useUserStore = defineStore('user', {
  state: () => ({
    users: JSON.parse(localStorage.getItem('users') || '[]') as User[],
    currentUser: JSON.parse(localStorage.getItem('currentUser') || 'null') as User | null
  }),

  getters: {
    isLoggedIn: (state) => !!state.currentUser,

    // Геттеры для корзины
    countProductsInBasket: (state) =>
      state.currentUser?.basket.reduce((total: number, p: Product) => total + p.count, 0) || 0,

    allPriceProductsInBasket: (state) =>
      state.currentUser?.basket.reduce((total: number, p: Product) => total + (p.price * p.count), 0) || 0,

    getBasketItems: (state) => state.currentUser?.basket || [],

    getProductCount: (state) => (productId: number) => {
      const product = state.currentUser?.basket.find(item => item.id === productId);
      return product ? product.count : 0;
    }
  },

  actions: {
    saveToStorage() {
      localStorage.setItem('users', JSON.stringify(this.users));
      localStorage.setItem('currentUser', JSON.stringify(this.currentUser));
    },

    register(email: string, password: string) {
      if (this.users.find(user => user.email === email)) {
        throw new Error('Пользователь уже существует');
      }

      const newUser: User = {
        email,
        password,
        basket: []
      };

      this.users.push(newUser);
      this.saveToStorage();
    },

    login(email: string, password: string) {
      const user = this.users.find(user => user.email === email && user.password === password);
      if (!user) throw new Error('Неверный email или пароль');

      this.currentUser = user;
      this.saveToStorage();
    },

    logout() {
      this.currentUser = null;
      this.saveToStorage();
    },

    // Методы корзины
    addOrUpdateProduct(product: Product) {
      if (!this.currentUser) return;

      const existing = this.currentUser.basket.find(item => item.id === product.id);
      if (existing) {
        existing.count += product.count;
      } else {
        this.currentUser.basket.push({ ...product });
      }
      this.saveToStorage();
    },

    decreaseOrRemoveProduct(productId: number) {
      if (!this.currentUser) return;

      const index = this.currentUser.basket.findIndex(item => item.id === productId);
      if (index !== -1) {
        if (this.currentUser.basket[index].count > 1) {
          this.currentUser.basket[index].count -= 1;
        } else {
          this.currentUser.basket.splice(index, 1);
        }
        this.saveToStorage();
      }
    },

    removeProductCompletely(productId: number) {
      if (!this.currentUser) return;

      this.currentUser.basket = this.currentUser.basket.filter(item => item.id !== productId);
      this.saveToStorage();
    },

    clearBasket() {
      if (this.currentUser) {
        this.currentUser.basket = [];
        this.saveToStorage();
      }
    },
    
    initBasket() {
      this.getBasketItems
    }
  }
});