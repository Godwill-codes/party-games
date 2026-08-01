"use client";

import { useRouter } from "next/navigation";
import { startPlaying } from "@/lib/backgroundAudio";

export default function HomePage() {
  const router = useRouter();

  function handleStart() {
    startPlaying();
    router.push("/play");
  }

  return (
    <main className="min-h-screen bg-charcoal text-cream flex flex-col items-center justify-center p-8 text-center">
      <h1 className="bubble-title text-5xl mb-4">Party Games</h1>
      <p className="text-gold font-semibold mb-10 max-w-sm">
        Never Have I Ever, Truth or Dare, Charades, and Do or Drink — all in one app.
      </p>

      <button
        onClick={handleStart}
        className="bg-gold hover:bg-gold-light active:translate-y-1 border-4 border-ink px-10 py-4 rounded-xl font-extrabold text-xl text-ink transition-transform"
      >
        Start →
      </button>
    </main>
  );
}