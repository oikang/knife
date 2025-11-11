export interface Choice {
  text: string;
  prompt: string;
}

export interface Scene {
  character: string; // Speaker's name. Can be character or player.
  // Fix: Add 'narration' to the possible roles to align with application logic.
  role: 'model' | 'user' | 'narration';
  text: string;
  background?: string;
  choices?: Choice[];
  isEnd?: boolean;
  affinityChange?: number;
}


export interface Character {
  name: string;
  gender: 'male' | 'female';
  profileImage: string;
  sprite?: string;
  initialDialogue: string;
  characterBackground: string;
}

export interface SaveData {
  gameState: 'PLAYING';
  playerGender: 'male' | 'female';
  selectedFaction: 'slayer' | 'demon';
  selectedCharacter: Character;
  playerName: string;
  history: Scene[];
  affinity: number;
  completedCharacters: string[];
}