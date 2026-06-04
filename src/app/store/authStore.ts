import { create } from "zustand";

interface AuthState {
  token: string | null;
  user: any;

  login: (
    username: string,
    password: string
  ) => Promise<boolean>;

  logout: () => void;
}

export const useAuthStore =
  create<AuthState>((set) => ({
    token:
      typeof window !== "undefined"
        ? localStorage.getItem("token")
        : null,

    user: null,

    login: async (
      username,
      password
    ) => {
      try {
        const response = await fetch(
          "https://dummyjson.com/auth/login",
          {
            method: "POST",

            headers: {
              "Content-Type":
                "application/json",
            },

            body: JSON.stringify({
              username,
              password,
            }),
          }
        );

        const data =
          await response.json();

        if (data.accessToken) {
          localStorage.setItem(
            "token",
            data.accessToken
          );

          set({
            token: data.accessToken,
            user: data,
          });

          return true;
        }

        return false;
      } catch (error) {
        console.log(error);

        return false;
      }
    },

    logout: () => {
      localStorage.removeItem("token");

      set({
        token: null,
        user: null,
      });
    },
  }));