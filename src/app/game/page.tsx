"use client";
import { Player, GameState, GameMode } from "@/types/game";
import { useState, useEffect } from "react";
import { getNextPrompt } from "@/lib/gameEngine";

export default function GamePage() {
  const [gameState, setGameState] = useState<GameState | null>(null);
  const [currentPromptText, setCurrentPromptText] = useState<string | null>(null);

  // Runs once when the page first loads
  useEffect(() => {
    const stored = localStorage.getItem("players");
    if (!stored) return;

    const players: Player[] = JSON.parse(stored);

    const savedMode = localStorage.getItem("currentMode") as GameMode;

const initialState: GameState = {
  players,
  currentMode: savedMode || "neverHaveIEver",
  currentPlayerIndex: 0,
  usedPromptIds: [],
};
    setGameState(initialState);
  }, []);

  function handleNext() {
    if (!gameState) return;

    const prompt = getNextPrompt(gameState);
    if (!prompt) {
      setCurrentPromptText("You've used every prompt! 🎉");
      return;
    }

    setCurrentPromptText(prompt.text);

    setGameState({
      ...gameState,
      usedPromptIds: [...gameState.usedPromptIds, prompt.id],
      currentPlayerIndex: (gameState.currentPlayerIndex + 1) % gameState.players.length,
    });
  }

  if (!gameState) {
    return (
      <main className="min-h-screen bg-gray-900 text-white flex items-center justify-center">
        <p>No players found — go back and add players first.</p>
      </main>
    );
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <main className="min-h-screen bg-gray-900 text-white flex flex-col items-center justify-center p-8">
      <p className="text-purple-400 mb-2">Current turn:</p>
      <h2 className="text-2xl font-bold mb-8">{currentPlayer.name}</h2>

      <div className="bg-gray-800 rounded-xl p-8 max-w-md text-center text-xl mb-8">
        {currentPromptText ?? "Press below to reveal the first prompt"}
      </div>

      <button
        onClick={handleNext}
        className="bg-purple-600 hover:bg-purple-700 px-6 py-3 rounded font-bold text-lg"
      >
        Next Prompt →
      </button>
    </main>
  );
}