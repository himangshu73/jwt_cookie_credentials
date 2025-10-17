"use client";

import { useAuthStore } from "@/lib/store/useAuthStore";

export default function Home() {
  const user = useAuthStore((s) => s.user);
  return (
    <main className="p-6">
      {user ? (
        <h1 className="text-2xl font-semibold">
          Welcome back, {user.name || user.email}
        </h1>
      ) : (
        <h1 className="text-2xl font-semibold">
          Please{" "}
          <a href="/login" className="text-blue-500">
            login
          </a>
        </h1>
      )}
    </main>
  );
}
