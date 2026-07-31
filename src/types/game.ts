export type GameMode = "neverHaveIEver" | "charades" | "truthOrDare" | "doOrDrink";

export type Intensity = "mild" | "medium" | "deep";
export type PromptType = "truth" | "dare";
export interface Player {
  id: string;
  name: string;
}

export interface Prompt {
  id: string;
  text: string;
  intensity?: Intensity;   // used by Never Have I Ever / Truth or Dare
  category?: string;       // used by Charades (e.g. "movies", "animals")
  type?: PromptType;
}

export interface GameState {
  players: Player[];
  currentMode: GameMode;
  currentPlayerIndex: number;
  usedPromptIds: string[]; // tracks prompts already shown, so we don't repeat
}