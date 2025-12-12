import { useEffect, useRef } from "react";
import { Place } from "../types";

interface StreetViewModalProps {
  isOpen: boolean;
  onClose: () => void;
  place: Place | null;
}

export function StreetViewModal({
  isOpen,
  onClose,
  place,
}: StreetViewModalProps) {
  const panoramaRef = useRef<HTMLDivElement>(null);
  const panoramaInstanceRef = useRef<google.maps.StreetViewPanorama | null>(
    null
  );

  useEffect(() => {
    if (!isOpen || !place || !panoramaRef.current) return;

    // Clean up previous instance
    if (panoramaInstanceRef.current) {
      panoramaInstanceRef.current = null;
    }

    const panorama = new google.maps.StreetViewPanorama(panoramaRef.current, {
      position: { lat: place.lat, lng: place.lng },
      pov: { heading: 0, pitch: 0 },
      zoom: 1,
    });

    panoramaInstanceRef.current = panorama;

    return () => {
      if (panoramaInstanceRef.current) {
        panoramaInstanceRef.current = null;
      }
    };
  }, [isOpen, place]);

  useEffect(() => {
    const handleEscape = (e: KeyboardEvent) => {
      if (e.key === "Escape" && isOpen) {
        onClose();
      }
    };

    if (isOpen) {
      document.addEventListener("keydown", handleEscape);
      return () => document.removeEventListener("keydown", handleEscape);
    }
  }, [isOpen, onClose]);

  if (!isOpen || !place) return null;

  return (
    <div
      className="fixed inset-0 bg-black/80 backdrop-blur-sm z-50 flex items-center justify-center"
      onClick={onClose}
    >
      <div
        className="w-full h-full max-w-6xl max-h-[90vh] m-4 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          onClick={onClose}
          className="absolute top-4 right-4 z-10 bg-white/90 backdrop-blur-sm rounded-full w-10 h-10 flex items-center justify-center shadow-lg hover:bg-white transition-colors text-gray-700 font-bold"
        >
          ×
        </button>
        <div ref={panoramaRef} className="w-full h-full rounded-lg" />
      </div>
    </div>
  );
}

