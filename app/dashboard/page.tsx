import { Suspense } from "react";
import { redirect } from "next/navigation";
import { createClient } from "@/lib/supabase/server";
import { logout } from "@/app/auth/actions";
import { connection } from "next/server";

async function UserInfo() {
  await connection();

  const supabase = await createClient();
  const { data } = await supabase.auth.getClaims();
  // Lapisan kedua. Lapisan pertama sudah dijaga proxy.ts.
  if (!data?.claims) {
    redirect("/login");
  }

  return (
    <div className="space-y-4">
      <p>
        Masuk sebagai <strong>{data.claims.email}</strong>
      </p>
      <form action={logout}>
        <button
          type="submit"
          className="rounded-md border border-neutral-600 px-3 py-2"
        >
          Keluar
        </button>
      </form>
    </div>
  );
}

export default function DashboardPage() {
  return (
    <main className="mx-auto max-w-3xl space-y-6 p-6">
      <h1 className="text-2xl font-semibold">Dashboard</h1>
      <Suspense fallback={<p>Memuat...</p>}>
        <UserInfo />
      </Suspense>
    </main>
  );
}