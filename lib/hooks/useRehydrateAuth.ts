import { useEffect } from "react";
import { useAuthStore } from "../store/useAuthStore";

export default function useRehydrateAuth() {
  const setUser = useAuthStore((s) => s.setUser);

  useEffect(() => {
    async function fetchMe() {
      try {
        const res = await fetch("/api/me", {
          method: "GET",
          credentials: "include",
        });
        const data = await res.json();
        if (data?.user) {
          setUser(data.user);
        } else {
          setUser(null);
        }
      } catch (error) {
        console.error("rehydrate error", error);
        setUser(null);
      }
    }

    fetchMe();
  }, [setUser]);
}
