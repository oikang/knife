
import React from 'react';

interface BackgroundProps {
  imageUrl: string;
}

const Background: React.FC<BackgroundProps> = ({ imageUrl }) => {
  return (
    <div
      key={imageUrl}
      className="absolute inset-0 bg-cover bg-center transition-opacity duration-1000 animate-fade-in"
      style={{ backgroundImage: `url(${imageUrl})` }}
    >
      <style>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        .animate-fade-in {
          animation: fade-in 1s ease-in-out;
        }
      `}</style>
    </div>
  );
};

export default Background;
