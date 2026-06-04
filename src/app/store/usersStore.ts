"use client";

import { create } from "zustand";

interface UsersState {
  users: any[];
  loading: boolean;
  fetchUsers: () => Promise<void>;
}

export const useUsersStore = create<UsersState>((set) => ({
  users: [],
  loading: false,

  fetchUsers: async () => {
    set({ loading: true });

    try {
      const res = await fetch(
        "https://dummyjson.com/users?limit=10&skip=0"
      );

      const data = await res.json();

      set({
        users: data.users,
        loading: false,
      });

      localStorage.setItem(
        "users",
        JSON.stringify(data.users)
      );
    } catch (error) {
      console.log(error);

      set({ loading: false });
    }
  },
}));