import { useAuthStore } from "../store/useAuthStore";

export async function logout() {
  try {
    await fetch("/api/logout", {
      method: "POST",
      credentials: "include",
    });
  } catch (error) {
    console.log("logout error", error);
  }
  useAuthStore.getState().logoutClientOnly();
}
