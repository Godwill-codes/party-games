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
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      <h1 className="text-3xl font-bold mb-8">Choose a Game</h1>

      <div className="grid gap-4 w-full max-w-sm">
        {modes.map((mode) => (
          <button
            key={mode.id}
            onClick={() => chooseMode(mode.id)}
            className="bg-gray-800 hover:bg-gray-700 rounded-xl p-6 text-left"
          >
            <div className="text-xl font-bold">{mode.label}</div>
            <div className="text-gray-400 text-sm">{mode.description}</div>
          </button>
        ))}
      </div>
    </main>
  );
}