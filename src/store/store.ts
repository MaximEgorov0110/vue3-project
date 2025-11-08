import { useProductsStore } from "./modules/products";
import { useUserStore } from "./modules/users";

export const useStore = () => ({
  products: useProductsStore(),
  user: useUserStore()
});