import React, { useEffect, useState } from 'react';

const Petals: React.FC<{ intensity?: 'low' | 'medium' | 'high' }> = ({ intensity = 'low' }) => {
  const [petals, setPetals] = useState<number[]>([]);

  useEffect(() => {
    const count = intensity === 'high' ? 40 : intensity === 'medium' ? 20 : 10;
    setPetals(Array.from({ length: count }, (_, i) => i));
  }, [intensity]);

  return (
    <div className="absolute inset-0 overflow-hidden pointer-events-none z-0">
      {petals.map((i) => (
        <div
          key={i}
          className="absolute animate-fall opacity-70"
          style={{
            left: `${Math.random() * 100}%`,
            top: `-${Math.random() * 20}%`,
            animationDelay: `${Math.random() * 5}s`,
            animationDuration: `${5 + Math.random() * 10}s`,
            width: `${10 + Math.random() * 15}px`,
            height: `${10 + Math.random() * 15}px`,
            background: Math.random() > 0.5 ? '#9f1239' : '#e11d48', // Rose colors
            borderRadius: '50% 0 50% 50%',
            filter: 'blur(1px)',
          }}
        />
      ))}
    </div>
  );
};

export default Petals;
