import React, { useEffect, useState } from 'react';

const StageFinale: React.FC = () => {
  const [showSignature, setShowSignature] = useState(false);

  useEffect(() => {
    const timer = setTimeout(() => {
      setShowSignature(true);
    }, 12000); // Show signature after reading time
    return () => clearTimeout(timer);
  }, []);

  return (
    <div className="min-h-screen w-full flex flex-col items-center justify-center relative z-20 p-6 overflow-y-auto">
      <div className="max-w-2xl w-full bg-black/40 backdrop-blur-sm p-8 md:p-16 rounded-3xl border-t border-b border-amber-500/30 shadow-[0_0_100px_rgba(212,175,55,0.2)] animate-fade-in-slow my-10">
        <div className="space-y-8 text-center">
          <p className="font-amiri text-xl md:text-2xl text-rose-100/90 leading-loose animate-fade-in">
            يمكن ما أعرف أكتب مثلج…
            <br />
            بس أعرف إنو من عرفتك، حياتي صارت أجمل بوجودج.
          </p>
          
          <p className="font-amiri text-2xl md:text-3xl text-white font-bold drop-shadow-lg leading-loose delay-1000 animate-fade-in">
            إنتِ مو مجرد حب…
            <br />
            إنتِ أمان أرجعله،
            <br />
            إنتِ سكينة قلبي،
            <br />
            إنتِ الشعور اللي ما يتكرر مرتين بالعمر.
          </p>

          <p className="font-amiri text-xl md:text-2xl text-rose-100/90 leading-loose delay-2000 animate-fade-in">
            كل يوم أحبج أكثر من اليوم اللي قبله،
            <br />
            وكل لحظة يمّج أحس الدنيا اختارتني.
          </p>

          <div className="py-6">
            <p className="font-aref text-3xl md:text-4xl text-amber-200 leading-relaxed delay-3000 animate-fade-in">
              إذا عندي أمنية وحدة بس…
              <br />
              فهي تبقين إنتِ يمّي
              <br />
              اليوم،
              <br />
              وباچر،
              <br />
              وطول العمر.
            </p>
          </div>

          {showSignature && (
            <div className="mt-12 pt-8 border-t border-white/10 animate-fade-in-slow">
              <p className="font-amiri text-lg text-white/60 mb-2">من حبيبج عمر كريمان</p>
              <h2 className="font-aref text-4xl text-rose-500 drop-shadow-[0_0_10px_rgba(244,63,94,0.8)]">
                إلى أحلى كاتبة بالدنيا ❤️🌹
              </h2>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default StageFinale;
