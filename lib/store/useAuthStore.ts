import { create } from "zustand";

type User = { id: number; name?: string | null; email: string };

interface AuthState {
  user: User | null;
  setUser: (u: User | null) => void;
  logoutClientOnly: () => void;
}

export const useAuthStore = create<AuthState>((set) => ({
  user: null,
  setUser: (u) => set({ user: u }),
  logoutClientOnly: () => set({ user: null }),
}));
