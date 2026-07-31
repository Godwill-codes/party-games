export type GameMode = "neverHaveIEver" | "charades" | "truthOrDare";

export type Intensity = "mild" | "medium" | "deep";

export interface Player {
  id: string;
  name: string;
}

export interface Prompt {
  id: string;
  text: string;
  intensity?: Intensity;   // used by Never Have I Ever / Truth or Dare
  category?: string;       // used by Charades (e.g. "movies", "animals")
}

export interface GameState {
  players: Player[];
  currentMode: GameMode;
  currentPlayerIndex: number;
  usedPromptIds: string[]; // tracks prompts already shown, so we don't repeat
}