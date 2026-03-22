import { create } from "zustand";
import { persist } from "zustand/middleware";
import toast from "react-hot-toast";

const calculateTotal = (items) => {
  return items.reduce((total, el) => {
    return total + el.quantity * (el.discount_price || el.original_price);
  }, 0);
};

export const selectedCategory = create((set) => ({
  value: "",
  setCategory: (documentId) => set({ value: documentId }),
}));
export const useWishlist = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product) =>
        set((state) => {
          const exists = state.items.find(
            (el) => el.documentId === product.documentId,
          );

          if (exists) {
            toast.error("Product already in wishlist");
            return { items: state.items };
          }

          toast.success("Added to wishlist ❤️");

          return {
            items: [...state.items, product],
          };
        }),

      removeItem: (documentId) =>
        set((state) => {
          toast("Removed from wishlist");

          return {
            items: state.items.filter((el) => el.documentId !== documentId),
          };
        }),

      toggleItem: (product) =>
        set((state) => {
          const exists = state.items.find(
            (el) => el.documentId === product.documentId,
          );

          if (exists) {
            toast("Removed from wishlist");
            return {
              items: state.items.filter(
                (el) => el.documentId !== product.documentId,
              ),
            };
          }

          toast.success("Added to wishlist ❤️");

          return {
            items: [...state.items, product],
          };
        }),
    }),
    {
      name: "wishlist-storage",
    },
  ),
);

export const useCart = create(
  persist(
    (set) => ({
      items: [],
      total: 0,

      addItem: (product) =>
        set((state) => {
          const products = [...state.items];

          const index = products.findIndex(
            (el) => el.documentId === product.documentId,
          );

          if (index === -1) {
            products.push({ ...product, quantity: 1 });
            toast.success("Product added to cart");
          } else {
            products[index].quantity++;
            toast.success(`Product quantity: ${products[index].quantity}`);
          }

          return {
            items: products,
            total: calculateTotal(products),
          };
        }),

      incrementQuantity: (documentId) =>
        set((state) => {
          const products = [...state.items];

          const index = products.findIndex(
            (el) => el.documentId === documentId,
          );

          if (index !== -1) {
            products[index].quantity++;
          }

          return {
            items: products,
            total: calculateTotal(products),
          };
        }),

      decrementQuantity: (documentId) =>
        set((state) => {
          const products = [...state.items];

          const index = products.findIndex(
            (el) => el.documentId === documentId,
          );

          if (index !== -1) {
            if (products[index].quantity > 1) {
              products[index].quantity--;
            } else {
              products.splice(index, 1);
            }
          }

          return {
            items: products,
            total: calculateTotal(products),
          };
        }),

      removeItem: (documentId) =>
        set((state) => {
          const products = [...state.items];

          const index = products.findIndex(
            (el) => el.documentId === documentId,
          );

          if (index !== -1) {
            products.splice(index, 1);
          }

          return {
            items: products,
            total: calculateTotal(products),
          };
        }),
    }),
    {
      name: "cart-storage",
    },
  ),
);
