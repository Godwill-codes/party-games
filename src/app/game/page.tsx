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
      <main className="min-h-screen bg-charcoal text-cream flex items-center justify-center p-8 text-center font-bold">
        <p>No players found — go back and add players first.</p>
      </main>
    );
  }

  const currentPlayer = gameState.players[gameState.currentPlayerIndex];

  return (
    <main className="min-h-screen bg-charcoal text-cream flex flex-col items-center justify-center p-8">
      <p className="text-gold font-bold mb-2 uppercase tracking-wide text-sm">Current turn:</p>
      <h2 className="bubble-title text-3xl mb-8">{currentPlayer.name}</h2>

      <div className="bg-charcoal border-4 border-gold rounded-xl p-8 max-w-md text-center text-xl font-bold text-cream mb-8">
        {currentPromptText ?? "Press below to reveal the first prompt"}
      </div>

      <button
        onClick={handleNext}
        className="bg-gold hover:bg-gold-light active:translate-y-1 border-4 border-ink px-8 py-4 rounded-xl font-extrabold text-xl text-ink transition-transform"
      >
        Next Prompt →
      </button>
    </main>
  );
}