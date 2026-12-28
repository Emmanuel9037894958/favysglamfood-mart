
import { create } from "zustand";
import { persist, createJSONStorage } from "zustand/middleware";

export const useCartStore = create(
  persist(
    (set) => ({
      items: [],

      addItem: (product, option) =>
        set((state) => {
          if (!Number.isFinite(option.price) || option.price <= 0) {
            return state;
          }

          const itemId = `${product.id}-${option.id}`;

          const existing = state.items.find(
            (item) => item.itemId === itemId
          );

          if (existing) {
            return {
              items: state.items.map((item) =>
                item.itemId === itemId
                  ? { ...item, quantity: item.quantity + 1 }
                  : item
              ),
            };
          }

          return {
            items: [
              ...state.items,
              {
                itemId,
                productId: product.id,
                name: product.name,
                image: product.image,
                optionId: option.id,
                optionName: option.name,
                price: option.price,
                quantity: 1,
              },
            ],
          };
        }),

      increaseQuantity: (itemId) =>
        set((state) => ({
          items: state.items.map((item) =>
            item.itemId === itemId
              ? { ...item, quantity: item.quantity + 1 }
              : item
          ),
        })),

      decreaseQuantity: (itemId) =>
        set((state) => ({
          items: state.items
            .map((item) =>
              item.itemId === itemId
                ? { ...item, quantity: item.quantity - 1 }
                : item
            )
            .filter((item) => item.quantity > 0),
        })),

      removeItem: (itemId) =>
        set((state) => ({
          items: state.items.filter(
            (item) => item.itemId !== itemId
          ),
        })),

      clearCart: () => set({ items: [] }),
    }),
    {
      name: "favysglam-shopping-cart",
      storage: createJSONStorage(() => localStorage),
      skipHydration: true,
    }
  )
);
