import Link from "next/link";

export default function Home() {
  return (
    <main className="flex min-h-screen flex-col items-center justify-center gap-4 p-6">
      <h1 className="text-3xl font-semibold">AI Business Analyst</h1>
      <div className="flex gap-3">
        <Link href="/login" className="rounded-md border border-neutral-600 px-4 py-2">
          Masuk
        </Link>
        <Link href="/register" className="rounded-md bg-white px-4 py-2 text-black">
          Daftar
        </Link>
      </div>
    </main>
  );
}