import React from 'react';
import { Scene, Character } from '../types';
import Background from './Background';
import CharacterSprite from './CharacterSprite';
import DialogueBox from './DialogueBox';
import AffinityMeter from './AffinityMeter';
import AffinityChangeNotification from './AffinityChangeNotification';

interface GameScreenProps {
  history: Scene[];
  playerName: string;
  character: Character;
  affinity: number;
  lastAffinityChange: number | null;
  onChoice: (choice: string) => void;
  isLoading: boolean;
  error: string | null;
  onRestart: () => void;
  onSave: () => void;
}

const GameScreen: React.FC<GameScreenProps> = ({ history, playerName, character, affinity, lastAffinityChange, onChoice, isLoading, error, onRestart, onSave }) => {
  const backgroundUrl = character.characterBackground;
  const spriteUrl = character.sprite;
  const lastScene = history.length > 0 ? history[history.length - 1] : null;

  if (!lastScene) {
      return <div className="text-white text-2xl flex items-center justify-center h-full">이야기를 불러오는 중...</div>;
  }

  return (
    <div className="relative w-full h-full bg-black">
      <Background imageUrl={backgroundUrl} />
      <AffinityMeter affinity={affinity} />
      <AffinityChangeNotification change={lastAffinityChange} affinity={affinity} />
      <div className="absolute top-4 right-4 flex gap-2 z-10">
        <button
          onClick={onSave}
          className="bg-blue-800 bg-opacity-70 text-white font-bold py-2 px-4 rounded-full hover:bg-blue-600 transition-colors"
          aria-label="저장하기"
        >
          저장하기
        </button>
        <button
          onClick={onRestart}
          className="bg-gray-800 bg-opacity-70 text-white font-bold py-2 px-4 rounded-full hover:bg-red-600 transition-colors"
          aria-label="다시 시작하기"
        >
          처음부터
        </button>
      </div>
      <CharacterSprite imageUrl={spriteUrl} characterName={character.name}/>
      <DialogueBox
        history={history}
        playerName={playerName}
        character={character}
        onChoice={onChoice}
        isLoading={isLoading}
        error={error}
        onRestart={onRestart}
      />
    </div>
  );
};

export default GameScreen;