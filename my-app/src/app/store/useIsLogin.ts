// import { create } from "zustand";

// type AuthState = {
//   token: string | null;
//   isAuth: boolean;
//   login: (token: string) => void;
//   logout: () => void;
// };

// export const useAuthStore = create<AuthState>((set) => ({
//   token:
//     typeof window !== "undefined"
//       ? localStorage.getItem("token")
//       : null,

//   isAuth:
//     typeof window !== "undefined"
//       ? !!localStorage.getItem("token")
//       : false,

//   login: (token) => {
//     localStorage.setItem("token", token);
//     set({ token, isAuth: true });
//   },

//   logout: () => {
//     localStorage.removeItem("token");
//     set({ token: null, isAuth: false });
//   },
// }));



import { create } from 'zustand'

type UseIsLogin = {
  IsLogin: boolean,
  setIsLogin: (v:boolean) => void
}

export const useIsLogin = create<UseIsLogin>((set) => ({
  IsLogin: false,
  setIsLogin: (v) => set(() => ({ IsLogin:v })),
  
}))