import { Prompt, Intensity, GameState } from "@/types/game";
import neverHaveIEverData from "@/data/neverHaveIEver.json";

// This tells TypeScript "trust me, this JSON matches the Prompt shape"
const allPrompts = neverHaveIEverData as Prompt[];

/**
 * Decides which intensity tier to pull from, based on how many
 * prompts have been shown so far. Think of it like a night getting
 * later — conversations start light and gradually go deeper.
 */
function getIntensityForRound(roundNumber: number): Intensity {
  if (roundNumber < 5) return "mild";
  if (roundNumber < 10) return "medium";
  return "deep";
}

/**
 * Picks the next prompt to show, skipping any that have already
 * been used this session (tracked in usedPromptIds).
 */
export function getNextPrompt(state: GameState): Prompt | null {
  const roundNumber = state.usedPromptIds.length;
  const targetIntensity = getIntensityForRound(roundNumber);

  // First, try to find an unused prompt matching the target intensity
  const candidates = allPrompts.filter(
    (p) => p.intensity === targetIntensity && !state.usedPromptIds.includes(p.id)
  );

  // If we've run out of prompts at that intensity, fall back to ANY unused prompt
  const pool = candidates.length > 0
    ? candidates
    : allPrompts.filter((p) => !state.usedPromptIds.includes(p.id));

  if (pool.length === 0) return null; // we've used every single prompt

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}