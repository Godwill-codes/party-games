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
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center p-8">
      <h1 className="text-3xl font-bold mb-6">Who&apos;s Playing?</h1>

      <div className="flex gap-2 mb-6">
        <input
          type="text"
          value={nameInput}
          onChange={(e) => setNameInput(e.target.value)}
          onKeyDown={(e) => e.key === "Enter" && addPlayer()}
          placeholder="Enter a name"
          className="px-4 py-2 rounded text-black"
        />
        <button
          onClick={addPlayer}
          className="bg-purple-600 hover:bg-purple-700 px-4 py-2 rounded font-semibold"
        >
          Add
        </button>
      </div>

      <ul className="w-full max-w-sm space-y-2">
        {players.map((player) => (
          <li
            key={player.id}
            className="flex justify-between items-center bg-gray-800 px-4 py-2 rounded"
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
    className="mt-8 bg-green-600 hover:bg-green-700 px-6 py-3 rounded font-bold text-lg"
  >
    Start Game →
  </button>
)}
   </main>
  );
}