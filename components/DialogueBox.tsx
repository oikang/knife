import React, { useState, useEffect, useRef, useCallback } from 'react';
import { Scene, Character } from '../types';

interface DialogueBoxProps {
  history: Scene[];
  playerName: string;
  character: Character;
  onChoice: (choice: string) => void;
  isLoading: boolean;
  error: string | null;
  onRestart: () => void;
}

interface TypingTextProps {
  text: string;
  onTextUpdate: () => void;
}

const TypingText: React.FC<TypingTextProps> = ({ text, onTextUpdate }) => {
  const [displayedText, setDisplayedText] = useState('');

  useEffect(() => {
    setDisplayedText('');
    let i = 0;
    const intervalId = setInterval(() => {
      if (i < text.length) {
        setDisplayedText((prev) => prev + text.charAt(i));
        i++;
        onTextUpdate();
      } else {
        clearInterval(intervalId);
      }
    }, 15); // Typing speed

    return () => clearInterval(intervalId);
  }, [text, onTextUpdate]);

  return <p className="text-xl text-white whitespace-pre-wrap" style={{ textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)' }}>{displayedText}</p>;
};


const LoadingBubble: React.FC = () => (
    <div className="flex items-center space-x-2 p-2">
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.3s]"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse [animation-delay:-0.15s]"></div>
        <div className="w-2 h-2 bg-gray-400 rounded-full animate-pulse"></div>
    </div>
);


const DialogueBox: React.FC<DialogueBoxProps> = ({ history, playerName, character, onChoice, isLoading, error, onRestart }) => {
  const [playerInput, setPlayerInput] = useState('');
  const inputRef = useRef<HTMLInputElement>(null);
  const scrollContainerRef = useRef<HTMLDivElement>(null);

  const scrollToBottom = useCallback(() => {
    if (scrollContainerRef.current) {
      scrollContainerRef.current.scrollTo({ top: scrollContainerRef.current.scrollHeight, behavior: 'smooth' });
    }
  }, []);

  useEffect(() => {
    scrollToBottom();
  }, [history, isLoading, scrollToBottom]);

  useEffect(() => {
    const lastScene = history.length > 0 ? history[history.length - 1] : null;
    if (!isLoading && !error && !lastScene?.isEnd && inputRef.current) {
      inputRef.current.focus();
    }
  }, [isLoading, error, history]);

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (playerInput.trim() && !isLoading) {
      onChoice(playerInput);
      setPlayerInput('');
    }
  };

  const lastScene = history.length > 0 ? history[history.length - 1] : null;

  return (
    <div className="absolute bottom-0 left-0 right-0 flex flex-col h-screen max-h-[60vh] bg-gradient-to-t from-black via-black/80 to-transparent">
      <div ref={scrollContainerRef} className="flex-grow overflow-y-auto custom-scrollbar p-6 pt-24 space-y-4">
        {history.map((scene, index) => {
            if (scene.role === 'narration') {
                return (
                    <div key={index} className="my-4 px-4 text-center">
                        <p className="text-lg text-gray-200 italic whitespace-pre-wrap" style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)' }}>
                            {scene.text}
                        </p>
                    </div>
                );
            }

            const isPlayer = scene.role === 'user';
            const isLastMessage = index === history.length - 1;
            const nameColor = character.gender === 'male' ? 'text-blue-300' : 'text-pink-300';

            return (
                <div key={index} className={`flex flex-col ${isPlayer ? 'items-end' : 'items-start'}`}>
                    <div className={`max-w-xl lg:max-w-2xl rounded-lg px-4 py-3 shadow-lg ${isPlayer ? 'bg-blue-700 bg-opacity-80' : 'bg-black bg-opacity-60'}`}>
                        {!isPlayer && (
                            <p className={`font-bold mb-1 text-lg ${nameColor}`}>{scene.character}</p>
                        )}
                        {isLastMessage && !isPlayer && !isLoading ? (
                            <TypingText text={scene.text} onTextUpdate={scrollToBottom} />
                        ) : (
                            <p className="text-xl text-white whitespace-pre-wrap" style={{ textShadow: '1px 1px 2px rgba(0, 0, 0, 0.7)' }}>{scene.text}</p>
                        )}
                    </div>
                </div>
            );
        })}
        {isLoading && (
              <div className="flex flex-col items-start">
                <div className="max-w-xl lg:max-w-2xl rounded-lg px-4 py-2 shadow-lg bg-black bg-opacity-60">
                      <p className={`font-bold mb-1 text-lg ${character.gender === 'male' ? 'text-blue-300' : 'text-pink-300'}`}>{character.name}</p>
                      <LoadingBubble />
                </div>
            </div>
        )}
      </div>

      <div className="flex-shrink-0 p-6 pt-2">
        {error ? (
            <div className="text-center">
              <p className="text-red-400 text-xl" style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)' }}>{error}</p>
              <button 
                onClick={() => window.location.reload()} // A simple retry for now
                className="mt-4 bg-blue-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-blue-600 transition-colors"
              >
                다시 시도
              </button>
          </div>
        ) : lastScene?.isEnd ? (
            <div className="text-center">
              <div className="bg-gray-800 bg-opacity-80 border border-gray-700 rounded-lg p-6 inline-block">
                <p className="text-yellow-300 text-2xl mb-4" style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)' }}>To be continued...</p>
                  <button 
                  onClick={onRestart}
                  className="bg-pink-500 text-white font-bold py-2 px-6 rounded-lg hover:bg-pink-600 transition-colors"
                >
                  새로운 이야기 시작하기
                </button>
              </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex gap-4">
            <input
              ref={inputRef}
              type="text"
              value={playerInput}
              onChange={(e) => setPlayerInput(e.target.value)}
              className="w-full bg-gray-900 bg-opacity-80 text-white text-xl p-4 rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-all"
              placeholder="대사를 입력하세요..."
              disabled={isLoading}
              aria-label="대사 입력"
            />
            <button
              type="submit"
              disabled={isLoading || !playerInput.trim()}
              className="bg-blue-500 text-white font-bold py-2 px-8 text-xl rounded-lg hover:bg-blue-600 transition-colors disabled:bg-gray-600 disabled:cursor-not-allowed"
              aria-label="전송"
            >
              전송
            </button>
          </form>
        )}
      </div>
      <style>{`
          .custom-scrollbar::-webkit-scrollbar {
              width: 8px;
          }
          .custom-scrollbar::-webkit-scrollbar-track {
              background: transparent; 
          }
          .custom-scrollbar::-webkit-scrollbar-thumb {
              background: #4a5568;
              border-radius: 4px;
          }
          .custom-scrollbar::-webkit-scrollbar-thumb:hover {
              background: #718096;
          }
      `}</style>
    </div>
  );
};

export default DialogueBox;