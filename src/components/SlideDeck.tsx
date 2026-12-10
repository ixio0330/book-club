import { useEffect } from "react";
import { SlidePageNumber } from "./SlidePageNumber";

interface SlideDeckProps {
  title: string;
  currentSlide: number;
  totalSlides: number;
  onPrev: () => void;
  onNext: () => void;
  onExit: () => void;
  children: React.ReactNode;
}

/** Shared presentation shell with keyboard navigation, edge click zones, and slide header. */
export function SlideDeck({
  title,
  currentSlide,
  totalSlides,
  onPrev,
  onNext,
  onExit,
  children,
}: SlideDeckProps) {
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        onExit();
      } else if (e.key === "ArrowRight" || e.key === " " || e.key === "ArrowDown") {
        onNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        onPrev();
      }
    };
    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [onExit, onNext, onPrev]);

  return (
    <div className="min-h-screen bg-neutral-900 flex flex-col items-center justify-center p-8 font-sans relative overflow-hidden">
      <button
        onClick={onExit}
        className="absolute top-8 left-8 w-12 h-12 flex items-center justify-center rounded-full bg-white/5 hover:bg-white/20 text-white/50 hover:text-white backdrop-blur-sm transition-all z-50 cursor-pointer shadow-lg"
        title="뒤로 가기"
      >
        <svg xmlns="http://www.w3.org/2000/svg" width="24" height="24" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2.5" strokeLinecap="round" strokeLinejoin="round">
          <path d="M19 12H5M12 19l-7-7 7-7" />
        </svg>
      </button>

      <div
        className="absolute left-0 top-0 w-[100px] h-full z-40 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={onPrev}
        title="이전 슬라이드"
      />

      <div
        className="absolute right-0 top-0 w-[100px] h-full z-40 cursor-pointer hover:bg-white/5 transition-colors"
        onClick={onNext}
        title="다음 슬라이드"
      />

      <div className="w-full max-w-[1280px] relative z-0 shadow-2xl">
        <div className="absolute top-6 left-0 w-full px-8 flex justify-between text-white/50 text-sm font-medium z-50 tracking-tight pointer-events-none">
          <span>{title}</span>
          <SlidePageNumber current={currentSlide + 1} total={totalSlides} />
        </div>

        {children}
      </div>
    </div>
  );
}
