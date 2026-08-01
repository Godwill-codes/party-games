"use client";
import { useRouter } from "next/navigation";
import { useState } from "react";
import { Player } from "@/types/game";

export default function PlayPage() {
  const [players, setPlayers] = useState<Player[]>([]);
  const [nameInput, setNameInput] = useState("");
const router = useRouter();

  function addPlayer() {
    const trimmed = nameInput.trim();
    if (trimmed === "") return; // ignore empty submissions

    const newPlayer: Player = {
      id: crypto.randomUUID(),
      name: trimmed,
    };

    setPlayers([...players, newPlayer]);
    setNameInput(""); // clear the input box after adding
  }

  function removePlayer(id: string) {
    setPlayers(players.filter((p) => p.id !== id));
  }

  return (
    <main className="min-h-screen bg-charcoal text-cream flex flex-col items-center p-8">
  <h1 className="bubble-title text-4xl mb-6">Who&apos;s Playing?</h1>
      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
          placeholder="Enter a name"
          className="px-4 py-3 rounded-xl border-4 border-ink text-ink bg-cream font-bold focus:outline-none focus:border-gold"
        />
        <button
          onClick={addPlayer}
        className="bg-gold hover:bg-gold-light active:translate-y-1 border-4 border-ink px-6 py-3 rounded-xl font-extrabold text-ink transition-transform"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-sm space-y-2">
        {players.map((player) => (
          <li
            key={player.id}
            className="flex justify-between items-center bg-cream text-ink border-4 border-ink px-4 py-3 rounded-xl font-bold"
          >
            <span>{player.name}</span>
            <button
              onClick={() => removePlayer(player.id)}
              className="text-red-400 hover:text-red-300 text-sm"
            >
              Remove
            </button>
          </li>
        ))}
      </ul>

    {players.length >= 2 && (
  <button
    onClick={() => {
     localStorage.setItem("players", JSON.stringify(players));
      router.push("/select-mode");
    }}
    className="mt-8 bg-gold hover:bg-gold-light active:translate-y-1 border-4 border-ink px-8 py-4 rounded-xl font-extrabold text-xl text-ink transition-transform"
  >
    Start Game →
  </button>
)}
   </main>
  );
}