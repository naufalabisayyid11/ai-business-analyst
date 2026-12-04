"use client";

import { useActionState } from "react";
import Link from "next/link";
import { login, register, type AuthState } from "@/app/auth/actions";

export default function AuthForm({ mode }: { mode: "login" | "register" }) {
  const isLogin = mode === "login";
  const [state, formAction, pending] = useActionState<AuthState, FormData>(
    isLogin ? login : register,
    undefined
  );

  return (
    <main className="flex min-h-screen items-center justify-center p-6">
      <form
        action={formAction}
        className="w-full max-w-sm space-y-4 rounded-xl border border-neutral-700 p-6"
      >
        <h1 className="text-2xl font-semibold">
          {isLogin ? "Masuk" : "Daftar"}
        </h1>

        <div className="space-y-1">
          <label htmlFor="email" className="text-sm">Email</label>
          <input
            id="email"
            name="email"
            type="email"
            required
            autoComplete="email"
            className="w-full rounded-md border border-neutral-600 bg-transparent px-3 py-2"
          />
        </div>

        <div className="space-y-1">
          <label htmlFor="password" className="text-sm">Password</label>
          <input
            id="password"
            name="password"
            type="password"
            required
            minLength={isLogin ? undefined : 8}
            autoComplete={isLogin ? "current-password" : "new-password"}
            className="w-full rounded-md border border-neutral-600 bg-transparent px-3 py-2"
          />
        </div>

        {state?.error && (
          <p className="text-sm text-red-400" role="alert">{state.error}</p>
        )}
        {state?.message && (
          <p className="text-sm text-green-400">{state.message}</p>
        )}

        <button
          type="submit"
          disabled={pending}
          className="w-full rounded-md bg-white px-3 py-2 font-medium text-black disabled:opacity-50"
        >
          {pending ? "Memproses..." : isLogin ? "Masuk" : "Daftar"}
        </button>

        <p className="text-center text-sm">
          {isLogin ? "Belum punya akun? " : "Sudah punya akun? "}
          <Link href={isLogin ? "/register" : "/login"} className="underline">
            {isLogin ? "Daftar" : "Masuk"}
          </Link>
        </p>
      </form>
    </main>
  );
}