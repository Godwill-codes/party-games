import { Prompt, Intensity, GameState } from "@/types/game";
import neverHaveIEverData from "@/data/neverHaveIEver.json";
import truthOrDareData from "@/data/truthOrDare.json";
import charadesData from "@/data/charades.json";
import doOrDrinkData from "@/data/doOrDrink.json";

// This tells TypeScript "trust me, this JSON matches the Prompt shape"
const allPrompts = neverHaveIEverData as Prompt[];
const truthOrDarePrompts = truthOrDareData as Prompt[];
const charadesPrompts = charadesData as Prompt[];
const doOrDrinkPrompts = doOrDrinkData as Prompt[];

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
export function getNextPrompt(state: GameState, promptType?: "truth" | "dare"): Prompt | null {
  const roundNumber = state.usedPromptIds.length;
  const targetIntensity = getIntensityForRound(roundNumber);

  // Pick which deck of prompts to use based on the current game mode
  let sourcePrompts: Prompt[] = allPrompts;
  if (state.currentMode === "truthOrDare") {
    sourcePrompts = truthOrDarePrompts;
  }else if (state.currentMode === "charades") {
  sourcePrompts = charadesPrompts;
}else if (state.currentMode === "doOrDrink") {
  sourcePrompts = doOrDrinkPrompts;
}
  

  // If playing Truth or Dare, further narrow down to just "truth" or just "dare"
  const filteredByType = promptType
    ? sourcePrompts.filter((p) => p.type === promptType)
    : sourcePrompts;

  const candidates = filteredByType.filter(
    (p) => p.intensity === targetIntensity && !state.usedPromptIds.includes(p.id)
  );

  const pool = candidates.length > 0
    ? candidates
    : filteredByType.filter((p) => !state.usedPromptIds.includes(p.id));

  if (pool.length === 0) return null;

  const randomIndex = Math.floor(Math.random() * pool.length);
  return pool[randomIndex];
}