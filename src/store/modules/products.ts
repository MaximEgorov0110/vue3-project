import { defineStore } from 'pinia';

export interface Product {
  id: number;
  preview: string;
  title: string;
  description: string;
  price: number;
  count: number;
}

const getImageUrl = (imageName: string) => {
  return `/src/assets/productsPrewiew/${imageName}.png`;
};

export const useProductsStore = defineStore('products', {
  state: () => ({
    items: [
      {
        id: 1,
        preview: getImageUrl('1'),
        title: "Устрицы по рокфеллеровски",
        description: "Значимость этих проблем настолько очевидна, что укрепление и развитие структуры",
        price: 2700,
        count: 0,
      },
      {
        id: 2,
        preview: getImageUrl('2'),
        title: "Свиные ребрышки на гриле с зеленью",
        description: "Не следует, однако забывать, что реализация намеченных плановых",
        price: 1600,
        count: 0,
      },
      {
        id: 3,
        preview: getImageUrl('3'),
        title: "Креветки по-королевски в лимонном соке",
        description: "Значимость этих проблем настолько очевидна, что укрепление и развитие структуры обеспечивает широкому кругу",
        price: 1820,
        count: 0,
      },
      {
        id: 4,
        preview: getImageUrl('1'),
        title: "Устрицы по рокфеллеровски",
        description: "Значимость этих проблем настолько очевидна, что укрепление и развитие структуры",
        price: 2700,
        count: 0,
      },
      {
        id: 5,
        preview: getImageUrl('2'),
        title: "Свиные ребрышки на гриле с зеленью",
        description: "Не следует, однако забывать, что реализация намеченных плановых",
        price: 1600,
        count: 0,
      },
      {
        id: 6,
        preview: getImageUrl('3'),
        title: "Креветки по-королевски в лимонном соке",
        description: "Значимость этих проблем настолько очевидна, что укрепление и развитие структуры обеспечивает широкому кругу",
        price: 1820,
        count: 0,
      },
      {
        id: 7,
        preview: getImageUrl('1'),
        title: "Устрицы по рокфеллеровски",
        description: "Значимость этих проблем настолько очевидна, что укрепление и развитие структуры",
        price: 2700,
        count: 0,
      },
      {
        id: 8,
        preview: getImageUrl('2'),
        title: "Свиные ребрышки на гриле с зеленью",
        description: "Не следует, однако забывать, что реализация намеченных плановых",
        price: 1600,
        count: 0,
      },
    ] as Product[]
  }),

  getters: {
    getProductById: (state) => (id: number) => state.items.find(product => product.id === id),
    getAllProducts: (state) => state.items,
  },

  actions: {
    updateProductCount(id: number, newCount: number) {
      const product = this.items.find(product => product.id === id);
      if (product) product.count = newCount;
    },
  }
});