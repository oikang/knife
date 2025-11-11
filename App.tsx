import React, { useState, useCallback, useEffect } from 'react';
import { Scene, Character, SaveData } from './types';
import { getInitialScene, MALE_CHARACTERS, FEMALE_CHARACTERS, MALE_DEMON_CHARACTERS, FEMALE_DEMON_CHARACTERS } from './constants';
import GameScreen from './components/GameScreen';
import LoginModal from './components/LoginModal';
import { generateNextScene, generateIntroSceneText, generateFirstScene } from './services/geminiService';
import ImageWrapper from './components/ImageWrapper';

type GameState = 'LOADING' | 'START_MENU' | 'GENDER_SELECTION' | 'FACTION_SELECTION' | 'CHARACTER_SELECTION' | 'PLAYER_NAME_INPUT' | 'NARRATION' | 'PLAYING';
const SAVE_KEY = 'kimetsu_no_renin_save_data';

const App: React.FC = () => {
  const [gameState, setGameState] = useState<GameState>('LOADING');
  const [playerGender, setPlayerGender] = useState<'male' | 'female' | null>(null);
  const [selectedFaction, setSelectedFaction] = useState<'slayer' | 'demon' | null>(null);
  const [availableCharacters, setAvailableCharacters] = useState<Character[]>([]);
  const [selectedCharacter, setSelectedCharacter] = useState<Character | null>(null);

  const [playerName, setPlayerName] = useState<string>('');
  const [isLoading, setIsLoading] = useState<boolean>(false);
  const [error, setError] = useState<string | null>(null);
  const [history, setHistory] = useState<Scene[]>([]);
  
  const [affinity, setAffinity] = useState<number>(0);
  const [lastAffinityChange, setLastAffinityChange] = useState<number | null>(null);
  const [completedCharacters, setCompletedCharacters] = useState<string[]>([]);
  const [saveDataExists, setSaveDataExists] = useState<boolean>(false);
  const [isLoginModalOpen, setIsLoginModalOpen] = useState<boolean>(false);
  const [narrationText, setNarrationText] = useState<string>('');

  const currentScene = history.length > 0 ? history[history.length - 1] : null;

  useEffect(() => {
    try {
      const savedData = localStorage.getItem(SAVE_KEY);
      if (savedData) {
        setSaveDataExists(true);
        setGameState('START_MENU');
      } else {
        setSaveDataExists(false);
        setIsLoginModalOpen(true);
        setGameState('GENDER_SELECTION');
      }
    } catch (error) {
      console.error("Failed to read from localStorage", error);
      setGameState('GENDER_SELECTION');
    }
  }, []);

  const saveGame = useCallback((currentState: {
    gameState: 'PLAYING';
    playerGender: 'male' | 'female';
    selectedFaction: 'slayer' | 'demon';
    selectedCharacter: Character;
    playerName: string;
    history: Scene[];
    affinity: number;
    completedCharacters: string[];
  }) => {
    try {
      const dataToSave: SaveData = currentState;
      localStorage.setItem(SAVE_KEY, JSON.stringify(dataToSave));
      setSaveDataExists(true);
    } catch (error) {
      console.error("Failed to save game", error);
    }
  }, []);

  const handleSave = () => {
    if (!playerGender || !selectedCharacter || !selectedFaction) return;
    saveGame({
        gameState: 'PLAYING',
        playerGender,
        selectedFaction,
        selectedCharacter,
        playerName,
        history,
        affinity,
        completedCharacters,
    });
    alert("게임이 저장되었습니다.");
  };

  const loadGame = useCallback(() => {
    setIsLoading(true);
    try {
      const savedDataString = localStorage.getItem(SAVE_KEY);
      if (!savedDataString) {
        setError("저장된 게임을 찾을 수 없습니다.");
        setGameState('GENDER_SELECTION');
        return;
      }
      const savedData: SaveData = JSON.parse(savedDataString);
      setGameState(savedData.gameState);
      setPlayerGender(savedData.playerGender);
      setSelectedFaction(savedData.selectedFaction);
      if (savedData.selectedFaction === 'slayer') {
        setAvailableCharacters(savedData.playerGender === 'female' ? MALE_CHARACTERS : FEMALE_CHARACTERS);
      } else {
        setAvailableCharacters(savedData.playerGender === 'female' ? MALE_DEMON_CHARACTERS : FEMALE_DEMON_CHARACTERS);
      }
      setSelectedCharacter(savedData.selectedCharacter);
      setPlayerName(savedData.playerName);
      setHistory(savedData.history);
      setAffinity(savedData.affinity);
      setCompletedCharacters(savedData.completedCharacters || []);
      setError(null);
    } catch (error) {
      console.error("Failed to load game", error);
      setError("게임 데이터를 불러오는 데 실패했습니다.");
      localStorage.removeItem(SAVE_KEY);
      setSaveDataExists(false);
      setGameState('GENDER_SELECTION');
    } finally {
        setIsLoading(false);
    }
  }, []);

  const clearSave = () => {
    try {
      localStorage.removeItem(SAVE_KEY);
      setSaveDataExists(false);
    } catch (error) {
      console.error("Failed to clear save data", error);
    }
  };

  const startNewGame = () => {
    setGameState('GENDER_SELECTION');
    clearSave();
    setPlayerGender(null);
    setSelectedFaction(null);
    setAvailableCharacters([]);
    setSelectedCharacter(null);
    setPlayerName('');
    setHistory([]);
    setAffinity(0);
    setLastAffinityChange(null);
    setCompletedCharacters([]);
    setError(null);
    setIsLoading(false);
  };

  const handleGenderSelect = (gender: 'male' | 'female') => {
    setPlayerGender(gender);
    setGameState('FACTION_SELECTION');
  };

  const handleFactionSelect = (faction: 'slayer' | 'demon') => {
    setSelectedFaction(faction);
    if (faction === 'slayer') {
        setAvailableCharacters(playerGender === 'female' ? MALE_CHARACTERS : FEMALE_CHARACTERS);
    } else {
        setAvailableCharacters(playerGender === 'female' ? MALE_DEMON_CHARACTERS : FEMALE_DEMON_CHARACTERS);
    }
    setGameState('CHARACTER_SELECTION');
  };
  
  const handleCharacterSelect = (character: Character) => {
    setSelectedCharacter(character);
  };
  
  const handleCharacterConfirm = async () => {
    if (selectedCharacter) {
      if (playerName.trim()) {
        await startGame();
      } else {
        setGameState('PLAYER_NAME_INPUT');
      }
    }
  };

  const startGame = async () => {
    if (!playerName.trim()) {
      alert('플레이어 이름을 입력해주세요.');
      return;
    }
    if (!selectedCharacter || !playerGender || !selectedFaction) {
        alert('캐릭터를 선택해주세요.');
        return;
    }

    setIsLoading(true);
    setError(null);
    try {
        const intro = await generateIntroSceneText(playerName, selectedCharacter, selectedFaction);
        setNarrationText(intro);
        setGameState('NARRATION');
    } catch (err) {
        setError("게임 시작에 실패했습니다. 다시 시도해주세요.");
        console.error("Failed to start game:", err);
        setGameState('PLAYER_NAME_INPUT'); // Go back
    } finally {
        setIsLoading(false);
    }
  };
  
  const proceedToGame = async () => {
    if (!selectedCharacter || !playerGender || !selectedFaction || !playerName) return;

    setIsLoading(true);
    setError(null);

    try {
      const firstScene = await generateFirstScene(narrationText, playerName, selectedCharacter, selectedFaction);
        
      // Fix: Add the narration scene to the history so it's displayed and saved.
      const narrationScene: Scene = {
        character: 'Narration',
        role: 'narration',
        text: narrationText,
      };

      const newHistory = [narrationScene, firstScene];
      const newAffinity = 0;
      
      setHistory(newHistory);
      setAffinity(newAffinity);
      setGameState('PLAYING');

    } catch (err) {
      setError("게임 시작에 실패했습니다. 다시 시도해주세요.");
      console.error("Failed to proceed to game:", err);
      setGameState('CHARACTER_SELECTION'); // Go back further
    } finally {
      setIsLoading(false);
    }
  }

  const handleChoice = useCallback(async (playerInput: string) => {
    if (!selectedCharacter || !playerGender || !selectedFaction) return;

    const playerScene: Scene = {
        character: playerName,
        role: 'user',
        text: playerInput,
    };

    const newHistoryWithPlayerMessage = [...history, playerScene];
    setHistory(newHistoryWithPlayerMessage);
    setIsLoading(true);
    setError(null);

    try {
      const nextScene = await generateNextScene(newHistoryWithPlayerMessage, playerName, selectedCharacter, selectedFaction);
      
      const finalHistory = [...newHistoryWithPlayerMessage, nextScene];
      const affinityChangeValue = nextScene.affinityChange || 0;
      const newAffinity = affinity + affinityChangeValue;
      let newCompletedCharacters = [...completedCharacters];

      if (nextScene.isEnd && !completedCharacters.includes(selectedCharacter.name)) {
        newCompletedCharacters.push(selectedCharacter.name);
      }

      setHistory(finalHistory);
      setAffinity(newAffinity);
      setCompletedCharacters(newCompletedCharacters);
      setLastAffinityChange(affinityChangeValue);

    } catch (err) {
      setError('스토리를 만드는 데 실패했어요. 잠시 후 다시 시도해 주세요.');
      console.error(err);
    } finally {
      setIsLoading(false);
    }
  }, [history, playerName, selectedCharacter, playerGender, selectedFaction, affinity, completedCharacters, saveGame]);

  const startNewGameWithConfirmation = () => {
    if (confirm('현재 진행 상황이 모두 사라집니다. 정말로 처음부터 시작하시겠습니까?')) {
      startNewGame();
    }
  };

  const renderContent = () => {
    switch (gameState) {
      case 'LOADING':
        return <div className="text-white text-2xl">로딩 중...</div>;
      case 'START_MENU':
        return (
            <div className="text-center">
                <h1 className="text-5xl font-bold text-white mb-4" style={{textShadow: '2px 2px 8px rgba(105, 180, 255, 0.7)'}}>칼날에 핀 꽃</h1>
                <p className="text-lg text-gray-200 mb-8">'귀멸의 칼날'의 등장인물과 새로운 이야기를 만들어보세요.</p>
                <div className="flex flex-col gap-4 w-full max-w-xs mx-auto">
                    <button onClick={loadGame} className="bg-green-500 text-white font-bold py-3 px-6 rounded-full text-2xl hover:bg-green-600 transition-transform transform hover:scale-105 shadow-lg">
                        계속하기
                    </button>
                    <button onClick={startNewGameWithConfirmation} className="bg-blue-500 text-white font-bold py-3 px-6 rounded-full text-2xl hover:bg-blue-600 transition-transform transform hover:scale-105 shadow-lg">
                        새로 시작하기
                    </button>
                    <button onClick={() => { if(confirm('정말로 모든 데이터를 삭제하시겠습니까? 되돌릴 수 없습니다.')) { clearSave(); alert("저장된 데이터가 삭제되었습니다."); setGameState('GENDER_SELECTION'); } }} className="bg-red-500 text-white font-bold py-3 px-6 rounded-full text-2xl hover:bg-red-600 transition-transform transform hover:scale-105 shadow-lg">
                        저장 데이터 삭제
                    </button>
                </div>
            </div>
        );
      case 'GENDER_SELECTION':
        return (
          <div className="text-center">
            <h1 className="text-5xl font-bold text-white mb-4" style={{textShadow: '2px 2px 8px rgba(105, 180, 255, 0.7)'}}>칼날에 핀 꽃</h1>
            <p className="text-lg text-gray-200 mb-8">'귀멸의 칼날'의 등장인물과 새로운 이야기를 만들어보세요.</p>
            <h2 className="text-3xl text-white my-6">당신의 성별은?</h2>
            <div className="flex gap-8 justify-center">
              <button onClick={() => handleGenderSelect('female')} className="bg-pink-500 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-pink-600 transition-all duration-300 transform hover:scale-105 shadow-lg">여자</button>
              <button onClick={() => handleGenderSelect('male')} className="bg-blue-500 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-blue-600 transition-all duration-300 transform hover:scale-105 shadow-lg">남자</button>
            </div>
            {saveDataExists && (
                 <button 
                    onClick={() => setGameState('START_MENU')}
                    className="mt-8 text-gray-300 hover:text-white underline">
                    뒤로가기
                 </button>
            )}
          </div>
        );
      case 'FACTION_SELECTION':
        return (
          <div className="text-center">
            <h2 className="text-4xl text-white font-bold mb-8">소속을 선택하세요</h2>
            <div className="flex gap-8 justify-center">
                <button onClick={() => handleFactionSelect('slayer')} className="bg-purple-600 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg">귀살대</button>
                <button onClick={() => handleFactionSelect('demon')} className="bg-red-700 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-red-800 transition-all duration-300 transform hover:scale-105 shadow-lg">혈귀</button>
            </div>
             <button 
                onClick={() => setGameState('GENDER_SELECTION')}
                className="mt-12 text-gray-300 hover:text-white underline">
                뒤로가기
             </button>
          </div>
        );
      case 'CHARACTER_SELECTION':
        return (
            <div className="text-center w-full max-w-6xl mx-auto px-4">
                <h2 className="text-4xl text-white font-bold mb-2">대화할 상대를 선택하세요</h2>
                <p className="text-gray-300 mb-8">선택한 캐릭터의 이미지를 다시 클릭하면 미리보기로 돌아갑니다.</p>
                <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 xl:grid-cols-5 gap-6">
                    {availableCharacters.map(char => (
                        <div key={char.name} 
                             onClick={() => handleCharacterSelect(char)}
                             className={`cursor-pointer border-4 rounded-lg transition-all duration-300 ${selectedCharacter?.name === char.name ? 'border-yellow-400 scale-105 shadow-2xl' : 'border-transparent hover:border-blue-500'}`}
                        >
                             <ImageWrapper src={char.profileImage} alt={char.name} className="w-full h-60 object-cover rounded-md" />
                             <p className="mt-2 text-white font-bold text-lg">{char.name}</p>
                        </div>
                    ))}
                </div>
                {selectedCharacter && (
                    <div className="fixed inset-0 bg-black bg-opacity-80 flex items-center justify-center z-20 animate-fade-in" onClick={() => setSelectedCharacter(null)}>
                        <div className="relative bg-gray-900 rounded-xl shadow-xl w-11/12 max-w-4xl flex flex-col md:flex-row overflow-hidden" onClick={(e) => e.stopPropagation()}>
                           <ImageWrapper src={selectedCharacter.characterBackground} alt={`${selectedCharacter.name} 배경`} className="w-full md:w-1/2 h-64 md:h-auto object-cover"/>
                            <div className="p-8 flex flex-col justify-between text-left">
                                <div>
                                    <h3 className="text-4xl font-bold text-white">{selectedCharacter.name}</h3>
                                    <p className="text-lg text-gray-300 mt-4 italic">"{selectedCharacter.initialDialogue}"</p>
                                </div>
                                <div className="flex gap-4 mt-8">
                                    <button onClick={handleCharacterConfirm} className="bg-green-500 text-white font-bold py-3 px-8 rounded-full text-xl hover:bg-green-600 transition-transform transform hover:scale-105 shadow-lg flex-grow">
                                        이 인물로 시작하기
                                    </button>
                                     <button onClick={() => setSelectedCharacter(null)} className="bg-gray-600 text-white font-bold py-3 px-8 rounded-full text-xl hover:bg-gray-700 transition-transform transform hover:scale-105 shadow-lg">
                                        취소
                                    </button>
                                </div>
                            </div>
                        </div>
                    </div>
                )}
                 <button 
                    onClick={() => setGameState('FACTION_SELECTION')}
                    className="mt-12 text-gray-300 hover:text-white underline">
                    뒤로가기
                 </button>
            </div>
        );
       case 'PLAYER_NAME_INPUT':
         return (
           <div className="text-center">
             <h2 className="text-4xl text-white font-bold mb-4">당신의 이름은?</h2>
             <form onSubmit={(e) => { e.preventDefault(); startGame(); }} className="flex flex-col items-center gap-4">
                <input
                    type="text"
                    value={playerName}
                    onChange={(e) => setPlayerName(e.target.value)}
                    className="w-full max-w-sm bg-gray-800 text-white text-2xl p-4 rounded-lg border-2 border-gray-600 focus:outline-none focus:ring-2 focus:ring-purple-500 transition-all text-center"
                    placeholder="이름을 입력하세요"
                    maxLength={15}
                    required
                />
                <button 
                    type="submit"
                    disabled={isLoading}
                    className="bg-purple-600 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-purple-700 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:bg-gray-500 disabled:cursor-wait"
                >
                    {isLoading ? '이야기 준비 중...' : '게임 시작'}
                </button>
             </form>
              <button 
                onClick={() => setGameState('CHARACTER_SELECTION')}
                className="mt-12 text-gray-300 hover:text-white underline">
                뒤로가기
              </button>
           </div>
         );
        case 'NARRATION':
            return (
                <div className="text-center flex flex-col items-center justify-center h-full max-w-3xl mx-auto px-4">
                    <p className="text-2xl text-gray-200 italic leading-relaxed whitespace-pre-wrap animate-fade-in" style={{ textShadow: '1px 1px 3px rgba(0, 0, 0, 0.7)' }}>
                        {narrationText}
                    </p>
                    <button 
                        onClick={proceedToGame}
                        disabled={isLoading}
                        className="mt-12 bg-green-500 text-white font-bold py-3 px-12 rounded-full text-2xl hover:bg-green-600 transition-all duration-300 transform hover:scale-105 shadow-lg disabled:bg-gray-500 disabled:cursor-wait"
                    >
                         {isLoading ? '로딩...' : '계속하기'}
                    </button>
                </div>
            );
      case 'PLAYING':
        if (!selectedCharacter) return <div className="text-white">오류: 캐릭터가 선택되지 않았습니다.</div>;
        return <GameScreen 
            history={history}
            playerName={playerName}
            character={selectedCharacter}
            affinity={affinity}
            lastAffinityChange={lastAffinityChange}
            onChoice={handleChoice}
            isLoading={isLoading}
            error={error}
            onRestart={startNewGameWithConfirmation}
            onSave={handleSave}
            />;
    }
  };

  return (
    <main className="w-screen h-screen bg-gray-900 flex items-center justify-center overflow-hidden">
        <div className="absolute inset-0 bg-cover bg-center opacity-30" style={{backgroundImage: "url('https://i.namu.wiki/i/dJgb3rCvikQOqwuDdatHFUDwmMaX8pvUSioZLKrnP_t4UQCopPGcK_oIEQT4P1mgGwqeKG0hK-RNeZGPsotRnA.webp')"}}></div>
        <div className="relative z-10 w-full h-full flex items-center justify-center">
            {renderContent()}
        </div>
         <LoginModal 
            isOpen={isLoginModalOpen} 
            onClose={() => setIsLoginModalOpen(false)}
            onGuestLogin={() => {
                setIsLoginModalOpen(false);
            }}
            onLoginSuccess={(nickname) => {
                setPlayerName(nickname);
                setIsLoginModalOpen(false);
            }}
          />
    </main>
  );
};

export default App;
