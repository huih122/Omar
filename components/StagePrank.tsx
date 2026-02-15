import React, { useState } from 'react';

interface PrankProps {
  onComplete: () => void;
}

const StagePrank: React.FC<PrankProps> = ({ onComplete }) => {
  const [noBtnPos, setNoBtnPos] = useState({ top: '50%', left: '30%' });
  const [attempts, setAttempts] = useState(0);
  const [showWarning, setShowWarning] = useState(false);

  const moveButton = () => {
    setAttempts(prev => prev + 1);
    const randomTop = Math.random() * 80 + 10; // Keep within 10-90% height
    const randomLeft = Math.random() * 80 + 10; // Keep within 10-90% width
    setNoBtnPos({ top: `${randomTop}%`, left: `${randomLeft}%` });

    if (attempts === 2) {
      setShowWarning(true);
      setTimeout(() => setShowWarning(false), 2000);
    }
  };

  return (
    <div className="flex flex-col items-center justify-center min-h-screen w-full relative z-10 p-4">
      <div className="bg-black/30 backdrop-blur-sm p-8 rounded-2xl border border-white/10 shadow-[0_0_50px_rgba(255,0,0,0.2)] text-center animate-fade-in max-w-md w-full">
        <h2 className="font-aref text-4xl md:text-5xl text-white mb-12 drop-shadow-lg">
          تحبيني؟
        </h2>
        
        <div className="relative h-32 w-full flex justify-center items-center gap-8">
          {/* Yes Button */}
          <button
            onClick={onComplete}
            className="px-8 py-3 bg-rose-600 hover:bg-rose-700 text-white font-amiri text-xl rounded-full shadow-lg transform hover:scale-110 transition-all duration-300 z-20"
          >
            أي طبعاً ❤️
          </button>

          {/* No Button (Running Away) */}
          <button
            onMouseEnter={moveButton}
            onClick={moveButton}
            style={{ 
              position: 'absolute', 
              top: attempts > 0 ? noBtnPos.top : 'auto', 
              left: attempts > 0 ? noBtnPos.left : 'auto',
              right: attempts === 0 ? '20%' : 'auto',
              transition: 'all 0.4s ease-out'
            }}
            className="px-8 py-3 bg-gray-600/50 text-white/80 font-amiri text-xl rounded-full cursor-pointer z-20"
          >
            لا
          </button>
        </div>

        {showWarning && (
          <div className="absolute top-full left-0 w-full mt-4 animate-bounce">
            <p className="text-red-400 font-bold font-amiri text-lg bg-black/80 p-2 rounded-lg inline-block">
              ممنوععععع جاوبي صح 😡❤️
            </p>
          </div>
        )}
      </div>
    </div>
  );
};

export default StagePrank;
