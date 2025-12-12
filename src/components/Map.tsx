import { useEffect, useRef } from "react";
import { Place, Thought } from "../types";
import { createStickerOverlay } from "./Sticker";

interface MapProps {
  places: Place[];
  thoughts: Thought[];
  selectedPlace: Place | null;
  onPlaceSelect: (place: Place) => void;
}

export function Map({ places, thoughts, selectedPlace, onPlaceSelect }: MapProps) {
  const mapRef = useRef<HTMLDivElement>(null);
  const mapInstanceRef = useRef<google.maps.Map | null>(null);
  const markersRef = useRef<google.maps.Marker[]>([]);
  const overlaysRef = useRef<(google.maps.OverlayView & { div?: HTMLDivElement })[]>([]);

  useEffect(() => {
    if (!mapRef.current || mapInstanceRef.current || typeof google === "undefined") return;

    // Initialize map
    const map = new google.maps.Map(mapRef.current, {
      zoom: 2,
      center: { lat: 0, lng: 0 },
      mapTypeId: google.maps.MapTypeId.ROADMAP,
      styles: [
        {
          featureType: "poi",
          elementType: "labels",
          stylers: [{ visibility: "off" }],
        },
      ],
    });

    mapInstanceRef.current = map;

    // Add markers for places
    const markers = places.map((place) => {
      const marker = new google.maps.Marker({
        position: { lat: place.lat, lng: place.lng },
        map,
        title: place.name_ua,
        icon: {
          url: "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMjQiIGhlaWdodD0iMjQiIHZpZXdCb3g9IjAgMCAyNCAyNCIgZmlsbD0ibm9uZSIgeG1sbnM9Imh0dHA6Ly93d3cudzMub3JnLzIwMDAvc3ZnIj4KPHBhdGggZD0iTTEyIDJDNi40OCAyIDIgNi40OCAyIDEyQzIgMTcuNTIgNi40OCAyMiAxMiAyMkMxNy41MiAyMiAyMiAxNy41MiAyMiAxMkMyMiA2LjQ4IDE3LjUyIDIgMTIgMlpNMTIgMjBDNy41OSAyMCA0IDE2LjQxIDQgMTJDNCA3LjU5IDcuNTkgNCAxMiA0QzE2LjQxIDQgMjAgNy41OSAyMCAxMkMyMCAxNi40MSAxNi40MSAyMCAxMiAyMFoiIGZpbGw9IiM0Mjg1RjQiLz4KPHBhdGggZD0iTTEyIDZDMTAuMzQgNiA5IDcuMzQgOSA5QzkgMTAuNjYgMTAuMzQgMTIgMTIgMTJDMTMuNjYgMTIgMTUgMTAuNjYgMTUgOUMxNSA3LjM0IDEzLjY2IDYgMTIgNlpNMTIgMTZDOS4zMyAxNiA3IDEzLjY3IDcgMTFIMTdDMTcgMTMuNjcgMTQuNjcgMTYgMTIgMTZaIiBmaWxsPSIjNDI4NUY0Ii8+Cjwvc3ZnPgo=",
          scaledSize: new google.maps.Size(32, 32),
        },
      });

      marker.addListener("click", () => {
        onPlaceSelect(place);
      });

      return marker;
    });

    markersRef.current = markers;
  }, [places, onPlaceSelect]);

  // Update map when selected place changes
  useEffect(() => {
    if (!mapInstanceRef.current || !selectedPlace) return;

    const map = mapInstanceRef.current;
    const position = { lat: selectedPlace.lat, lng: selectedPlace.lng };

    map.panTo(position);
    map.setZoom(15);
  }, [selectedPlace]);

  // Update stickers when thoughts change
  useEffect(() => {
    if (!mapInstanceRef.current) return;

    // Remove old overlays
    overlaysRef.current.forEach((overlay) => {
      overlay.setMap(null);
    });
    overlaysRef.current = [];

    // Create new overlays for thoughts
    thoughts.forEach((thought) => {
      const place = places.find((p) => p.id === thought.placeId);
      if (place) {
        const overlay = createStickerOverlay(
          thought,
          place.lat,
          place.lng,
          mapInstanceRef.current!
        );
        overlaysRef.current.push(overlay);
      }
    });
  }, [thoughts, places]);

  return <div ref={mapRef} className="w-full h-screen" />;
}

