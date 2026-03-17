import React, { useState, useRef, useEffect } from 'react';
import { ChevronLeft, ChevronRight } from 'lucide-react';

export default function BeforeAfterSlider({ before, after }: { before: string, after: string }) {
  const [position, setPosition] = useState(50);
  const sliderRef = useRef<HTMLDivElement>(null);
  const [isDragging, setIsDragging] = useState(false);

  const handleMove = (clientX: number) => {
    if (!sliderRef.current) return;
    const rect = sliderRef.current.getBoundingClientRect();
    const x = clientX - rect.left;
    const percent = Math.max(0, Math.min(100, (x / rect.width) * 100));
    setPosition(percent);
  };

  const onMouseMove = (e: React.MouseEvent) => {
    if (!isDragging) return;
    handleMove(e.clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    handleMove(e.touches[0].clientX);
  };

  const onInteractionStart = (clientX: number) => {
    setIsDragging(true);
    handleMove(clientX);
  };

  const onInteractionEnd = () => {
    setIsDragging(false);
  };

  useEffect(() => {
    const handleMouseUp = () => setIsDragging(false);
    window.addEventListener('mouseup', handleMouseUp);
    return () => window.removeEventListener('mouseup', handleMouseUp);
  }, []);

  return (
    <div 
      ref={sliderRef}
      className="relative w-full h-full overflow-hidden select-none cursor-ew-resize group"
      onMouseDown={(e) => onInteractionStart(e.clientX)}
      onMouseMove={onMouseMove}
      onTouchStart={(e) => onInteractionStart(e.touches[0].clientX)}
      onTouchMove={onTouchMove}
      onTouchEnd={onInteractionEnd}
    >
      <img src={after} alt="Après" loading="lazy" className="absolute inset-0 w-full h-full object-cover pointer-events-none" draggable={false} referrerPolicy="no-referrer" />
      <div className="absolute top-6 right-6 bg-terre-cuite text-white px-4 py-1.5 rounded-full font-bold text-sm tracking-widest shadow-lg pointer-events-none z-0">APRÈS</div>
      
      <div 
        className="absolute inset-0 w-full h-full overflow-hidden pointer-events-none z-10"
        style={{ clipPath: `inset(0 ${100 - position}% 0 0)` }}
      >
        <img src={before} alt="Avant" loading="lazy" className="absolute inset-0 w-full h-full object-cover" draggable={false} referrerPolicy="no-referrer" />
        <div className="absolute top-6 left-6 bg-black/70 backdrop-blur-md text-white px-4 py-1.5 rounded-full font-bold text-sm tracking-widest">AVANT</div>
      </div>
      
      <div 
        className="absolute top-0 bottom-0 w-1.5 bg-white z-20 cursor-ew-resize shadow-[0_0_10px_rgba(0,0,0,0.3)]"
        style={{ left: `${position}%`, transform: 'translateX(-50%)' }}
      >
        <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-14 h-14 bg-white rounded-full shadow-2xl flex items-center justify-center transition-transform group-hover:scale-110">
          <div className="flex gap-1">
            <ChevronLeft className="w-6 h-6 text-ardoise" />
            <ChevronRight className="w-6 h-6 text-ardoise" />
          </div>
        </div>
      </div>
    </div>
  );
}
