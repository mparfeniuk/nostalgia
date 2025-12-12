import { Place } from "../types";
import { i18n, Language } from "../i18n";

interface StepRailProps {
  places: Place[];
  selectedPlace: Place | null;
  onPlaceSelect: (place: Place) => void;
  language: Language;
}

const pixelFontUrl = new URL("../cyrillic-pixel-7/cyrillic_pixel-7.ttf", import.meta.url).href;

export function StepRail({
  places,
  selectedPlace,
  onPlaceSelect,
  language,
}: StepRailProps) {
  const t = i18n[language];

  return (
    <>
      {/* Font face for retro pixel style */}
      <style>{`
        @font-face {
          font-family: 'CyrillicPixel7';
          src: url('${pixelFontUrl}') format('truetype');
          font-weight: normal;
          font-style: normal;
          font-display: swap;
        }
      `}</style>

      {/* Mobile: compact select */}
      <div className="md:hidden absolute top-12 left-3 right-3 z-20">
        <select
          value={selectedPlace?.id || ""}
          onChange={(e) => {
            const place = places.find((p) => p.id === e.target.value);
            if (place) onPlaceSelect(place);
          }}
          className="w-full rounded border border-emerald-500/30 bg-black/90 px-3 py-1.5 text-sm text-emerald-100 shadow-[0_0_6px_rgba(16,185,129,0.2)] focus:outline-none focus:ring-2 focus:ring-lime-400 font-['CyrillicPixel7',_monospace]"
        >
          <option value="">{t.selectPlace}</option>
          {places.map((place) => (
            <option key={place.id} value={place.id}>
              {language === "ua" ? place.name_ua : place.name_en}
            </option>
          ))}
        </select>
      </div>

      {/* Desktop: vertical rail on the left */}
      <div className="hidden md:flex absolute top-3 left-3 z-20">
        <div className="flex flex-col gap-2 text-xs bg-black/75 px-3 py-3 rounded shadow-[0_0_12px_rgba(0,0,0,0.45)]">
          {places.map((place) => {
            const isActive = selectedPlace?.id === place.id;
            const label = language === "ua" ? place.name_ua : place.name_en;
            const title = place.tooltip ?? label;
            return (
              <button
                key={place.id}
                onClick={() => onPlaceSelect(place)}
                title={title}
                className={[
                  "flex items-center gap-2 rounded px-1.5 py-1 text-sm md:text-base font-medium transition",
                  "font-['CyrillicPixel7',_monospace] tracking-wide focus:outline-none",
                  isActive
                    ? "text-lime-200 drop-shadow-[0_0_6px_rgba(190,242,100,0.6)]"
                    : "text-emerald-200 hover:text-lime-200 drop-shadow-[0_0_4px_rgba(16,185,129,0.35)]"
                ].join(" ")}
                aria-label={`${t.selectPlace}: ${label}`}
              >
                <span className="text-left">{label}</span>
              </button>
            );
          })}
        </div>
      </div>
    </>
  );
}

