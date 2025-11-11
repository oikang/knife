import React from 'react';
import ImageWrapper from './ImageWrapper';

interface CharacterSpriteProps {
  imageUrl: string | undefined;
  characterName: string;
}

const CharacterSprite: React.FC<CharacterSpriteProps> = ({ imageUrl, characterName }) => {
  if (!imageUrl) {
    return null;
  }
  
  return (
    <div className="absolute bottom-0 right-1/2 translate-x-1/2 w-full h-full flex justify-center items-end">
      <ImageWrapper
        key={imageUrl}
        src={imageUrl}
        alt={characterName}
        className="max-h-[90%] w-auto object-contain transition-all duration-700 animate-slide-fade-in"
      />
       <style>{`
        @keyframes slide-fade-in {
          from { opacity: 0; transform: translateY(20px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-slide-fade-in {
          animation: slide-fade-in 0.7s ease-out;
        }
        .animate-fade-in {
          animation: fade-in 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default CharacterSprite;