"use client";

import { create } from "zustand";

interface ProductState {
  products: any[];
  loading: boolean;
  page: number;
  fetchProducts: (page?: number) => Promise<void>;
  nextPage: () => void;
  prevPage: () => void;
}

export const useProductStore = create<ProductState>(
  (set, get) => ({
    products: [],
    loading: false,
    page: 1,

    fetchProducts: async (page = 1) => {
      set({ loading: true });

      const limit = 10;
      const skip = (page - 1) * limit;

      try {
        const res = await fetch(
          `https://dummyjson.com/products?limit=${limit}&skip=${skip}`
        );

        const data = await res.json();

        set({
          products: data.products,
          loading: false,
          page,
        });

        localStorage.setItem(
          "products",
          JSON.stringify(data.products)
        );
      } catch (error) {
        console.log(error);

        set({ loading: false });
      }
    },

    nextPage: () => {
      const currentPage = get().page;
      get().fetchProducts(currentPage + 1);
    },

    prevPage: () => {
      const currentPage = get().page;

      if (currentPage > 1) {
        get().fetchProducts(currentPage - 1);
      }
    },
  })
);