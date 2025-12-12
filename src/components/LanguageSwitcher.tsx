import { useState } from "react";
import { Language, getLanguage, setLanguage } from "../i18n";

interface LanguageSwitcherProps {
  currentLanguage: Language;
  onLanguageChange: (lang: Language) => void;
}

export function LanguageSwitcher({
  currentLanguage,
  onLanguageChange,
}: LanguageSwitcherProps) {
  const [isVideoOpen, setIsVideoOpen] = useState(false);
  const [isVideoOpen2, setIsVideoOpen2] = useState(false);

  const handleLanguageChange = (lang: Language) => {
    setLanguage(lang);
    onLanguageChange(lang);
  };

  return (
    <div className="absolute top-3 right-3 z-10 bg-black/80 px-3 py-2 rounded shadow-[0_0_12px_rgba(0,0,0,0.45)]">
      <div className="flex items-center gap-2 text-xs font-['CyrillicPixel7',_monospace] tracking-wide text-emerald-200">
        <div className="flex items-center gap-2">
          <button
            onClick={() => handleLanguageChange("ua")}
            className={[
              "px-2 py-1 rounded focus:outline-none transition",
              currentLanguage === "ua"
                ? "text-lime-200 drop-shadow-[0_0_6px_rgba(190,242,100,0.6)]"
                : "text-emerald-200 hover:text-lime-200 drop-shadow-[0_0_4px_rgba(16,185,129,0.35)]",
            ].join(" ")}
            aria-label="Switch to Ukrainian"
          >
            UA
          </button>
          <span className="text-emerald-700">|</span>
          <button
            onClick={() => handleLanguageChange("en")}
            className={[
              "px-2 py-1 rounded focus:outline-none transition",
              currentLanguage === "en"
                ? "text-lime-200 drop-shadow-[0_0_6px_rgba(190,242,100,0.6)]"
                : "text-emerald-200 hover:text-lime-200 drop-shadow-[0_0_4px_rgba(16,185,129,0.35)]",
            ].join(" ")}
            aria-label="Switch to English"
          >
            EN
          </button>
        </div>
        <div className="flex items-center gap-1">
          <button
            onClick={() => setIsVideoOpen(true)}
            className="px-2 py-1 rounded focus:outline-none transition text-emerald-200 hover:text-lime-200 drop-shadow-[0_0_4px_rgba(16,185,129,0.35)]"
            aria-label="Open video 1"
            title="Open video 1"
          >
            🎞️
          </button>
          <button
            onClick={() => setIsVideoOpen2(true)}
            className="px-2 py-1 rounded focus:outline-none transition text-emerald-200 hover:text-lime-200 drop-shadow-[0_0_4px_rgba(16,185,129,0.35)]"
            aria-label="Open video 2"
            title="Open video 2"
          >
            🎬
          </button>
        </div>
      </div>
      {isVideoOpen && (
        <div className="fixed inset-0 z-30 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded shadow-[0_0_20px_rgba(0,0,0,0.6)] border border-emerald-500/40">
            <button
              onClick={() => setIsVideoOpen(false)}
              className="absolute -top-3 -right-3 bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-lg hover:bg-emerald-500 focus:outline-none"
              aria-label="Close video"
            >
              ×
            </button>
            <iframe
              className="w-full h-full rounded"
              src="https://www.youtube.com/embed/g3QBM31-rdI?si=ASB7mljHthp5mAUc"
              title="YouTube video player"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
      {isVideoOpen2 && (
        <div className="fixed inset-0 z-30 bg-black/80 backdrop-blur-sm flex items-center justify-center px-4">
          <div className="relative w-full max-w-3xl aspect-video bg-black rounded shadow-[0_0_20px_rgba(0,0,0,0.6)] border border-emerald-500/40">
            <button
              onClick={() => setIsVideoOpen2(false)}
              className="absolute -top-3 -right-3 bg-emerald-600 text-white rounded-full w-8 h-8 flex items-center justify-center text-sm shadow-lg hover:bg-emerald-500 focus:outline-none"
              aria-label="Close video 2"
            >
              ×
            </button>
            <iframe
              className="w-full h-full rounded"
              src="https://www.youtube.com/embed/X9ukSm5gmKk?si=ric92QAErLuI3AB5"
              title="YouTube video player 2"
              allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share"
              referrerPolicy="strict-origin-when-cross-origin"
              allowFullScreen
            />
          </div>
        </div>
      )}
    </div>
  );
}

