import { Place } from "../types";
import { i18n, Language } from "../i18n";

interface PlaceSelectorProps {
  places: Place[];
  selectedPlace: Place | null;
  onPlaceSelect: (place: Place) => void;
  language: Language;
}

export function PlaceSelector({
  places,
  selectedPlace,
  onPlaceSelect,
  language,
}: PlaceSelectorProps) {
  const t = i18n[language];

  return (
    <div className="absolute top-4 left-4 z-10">
      <select
        value={selectedPlace?.id || ""}
        onChange={(e) => {
          const place = places.find((p) => p.id === e.target.value);
          if (place) onPlaceSelect(place);
        }}
        className="bg-white/90 backdrop-blur-sm rounded-lg shadow-lg px-4 py-2 border-0 text-sm font-medium text-gray-700 focus:outline-none focus:ring-2 focus:ring-blue-500"
      >
        <option value="">{t.selectPlace}</option>
        {places.map((place) => (
          <option key={place.id} value={place.id}>
            {language === "ua" ? place.name_ua : place.name_en}
          </option>
        ))}
      </select>
    </div>
  );
}

