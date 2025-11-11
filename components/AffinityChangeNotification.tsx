import React, { useState, useEffect } from 'react';

interface AffinityChangeNotificationProps {
  change: number | null;
  affinity: number;
}

const AffinityChangeNotification: React.FC<AffinityChangeNotificationProps> = ({ change, affinity }) => {
  const [notification, setNotification] = useState<{ value: number; key: number } | null>(null);

  useEffect(() => {
    if (change !== null && change !== 0) {
      setNotification({ value: change, key: Date.now() });
      const timer = setTimeout(() => {
        setNotification(null);
      }, 2000); // Animation duration
      return () => clearTimeout(timer);
    }
  }, [change, affinity]); // Re-trigger when the specific change instance happens

  if (!notification) {
    return null;
  }

  return (
    <>
      <div
        key={notification.key}
        className={`fixed top-1/2 left-1/2 z-50 text-6xl font-bold ${notification.value > 0 ? 'text-green-400' : 'text-red-400'} animate-affinity-pop`}
        style={{ textShadow: '2px 2px 4px rgba(0,0,0,0.7)', transform: 'translate(-50%, -50%)' }}
      >
        {notification.value > 0 ? `+${notification.value}` : notification.value}
      </div>
      <style>{`
        @keyframes affinity-pop-animation {
          0% { opacity: 0; transform: translate(-50%, -50%) scale(0.5); }
          20% { opacity: 1; transform: translate(-50%, -60%) scale(1.1); }
          80% { opacity: 1; transform: translate(-50%, -70%) scale(1); }
          100% { opacity: 0; transform: translate(-50%, -80%) scale(0.8); }
        }
        .animate-affinity-pop {
          animation: affinity-pop-animation 2s ease-out forwards;
        }
      `}</style>
    </>
  );
};

export default AffinityChangeNotification;
