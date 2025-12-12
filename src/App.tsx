import { useState, useEffect } from "react";
import { id, tx } from "@instantdb/react";
import { FullscreenStreetView } from "./components/FullscreenStreetView";
import { ThoughtModal } from "./components/ThoughtModal";
import { LanguageSwitcher } from "./components/LanguageSwitcher";
import { StepRail } from "./components/StepRail";
import { MarathonFooter } from "./components/MarathonFooter";
import { Place, Thought } from "./types";
import { i18n, Language, getLanguage } from "./i18n";
import { db } from "./db/instant";
import placesData from "./data/places.json";

function App() {
  const [language, setLanguage] = useState<Language>(getLanguage);
  const [places] = useState<Place[]>(placesData as Place[]);
  const [selectedPlace, setSelectedPlace] = useState<Place | null>(places[0] || null);
  const [isThoughtModalOpen, setIsThoughtModalOpen] = useState(false);

  // Auto-select the first place on load
  useEffect(() => {
    if (places.length > 0 && !selectedPlace) {
      setSelectedPlace(places[0]);
    }
  }, [places, selectedPlace]);

  const { data } = db.useQuery({ thoughts: {} });
  const thoughts: Thought[] = data?.thoughts || [];

  const t = i18n[language];

  const handleAddThought = (text: string) => {
    if (!selectedPlace) {
      alert(language === "ua" 
        ? "Будь ласка, спочатку виберіть місце" 
        : "Please select a place first");
      return;
    }

    const thoughtId = id();
    db.transact(
      tx.thoughts[thoughtId].update({
        placeId: selectedPlace.id,
        text,
        createdAt: Date.now(),
      })
    );
  };

  const handleAddThoughtClick = () => {
    if (!selectedPlace) {
      alert(language === "ua" 
        ? "Будь ласка, спочатку виберіть місце" 
        : "Please select a place first");
      return;
    }
    setIsThoughtModalOpen(true);
  };

  return (
    <div className="relative w-full h-screen overflow-hidden">
      {/* Fullscreen Street View as the main view */}
      <FullscreenStreetView place={selectedPlace} />

      {/* UI Overlays */}
      <StepRail
        places={places}
        selectedPlace={selectedPlace}
        onPlaceSelect={setSelectedPlace}
        language={language}
      />

      <LanguageSwitcher
        currentLanguage={language}
        onLanguageChange={setLanguage}
      />

      <MarathonFooter />

      <ThoughtModal
        isOpen={isThoughtModalOpen}
        onClose={() => setIsThoughtModalOpen(false)}
        onSave={handleAddThought}
        language={language}
      />
    </div>
  );
}

export default App;

