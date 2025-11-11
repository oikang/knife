import React from 'react';

interface AffinityMeterProps {
  affinity: number;
}

const AffinityMeter: React.FC<AffinityMeterProps> = ({ affinity }) => {
  return (
    <div 
      className="absolute top-4 left-4 flex items-center z-10"
      aria-live="polite"
    >
      <div className="relative bg-black bg-opacity-50 text-white rounded-full p-2 pl-3 pr-4 flex items-center shadow-lg">
        <span role="img" aria-label="호감도" className="text-2xl mr-2">❤️</span>
        <span className="text-xl font-bold w-8 text-center">{affinity}</span>
      </div>
    </div>
  );
};

export default AffinityMeter;