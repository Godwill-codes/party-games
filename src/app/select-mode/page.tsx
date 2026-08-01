"use client";

import { useRouter } from "next/navigation";
import { GameMode } from "@/types/game";

const modes: { id: GameMode; label: string; description: string }[] = [
  { id: "neverHaveIEver", label: "Never Have I Ever", description: "Confess or drink" },
  { id: "truthOrDare", label: "Truth or Dare", description: "Choose your fate" },
  { id: "charades", label: "Charades", description: "Act it out" },
  { id: "doOrDrink", label: "Do or Drink", description: "Take the challenge or take a sip" },
];

export default function SelectModePage() {
  const router = useRouter();

  function chooseMode(mode: GameMode) {
    localStorage.setItem("currentMode", mode);
    router.push("/game");
  }

  return (
   <main className="min-h-screen bg-ink text-paper flex flex-col items-center justify-center p-8">
  <h1 className="bubble-title text-4xl mb-8">Choose a Game</h1>

  <div className="grid gap-4 w-full max-w-sm">
    {modes.map((mode) => (
      <button
  key={mode.id}
  onClick={() => chooseMode(mode.id)}
  className="bg-charcoal border-4 border-gold hover:bg-ink active:translate-y-1 rounded-xl p-6 text-left transition-transform"
>
  <div className="text-xl font-extrabold text-gold">{mode.label}</div>
  <div className="text-sm font-semibold text-cream opacity-80">{mode.description}</div>
</button>
    ))}
  </div>
</main>
  );
}