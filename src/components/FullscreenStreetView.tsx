import { useEffect, useRef, useState } from "react";
import { Place } from "../types";
import { logDebugInfo, checkApiKeyInUrl } from "../utils/debug";

interface FullscreenStreetViewProps {
  place: Place | null;
}

export function FullscreenStreetView({ place }: FullscreenStreetViewProps) {
  const panoramaRef = useRef<HTMLDivElement>(null);
  const panoramaInstanceRef = useRef<google.maps.StreetViewPanorama | null>(
    null
  );
  const streetViewServiceRef = useRef<google.maps.StreetViewService | null>(null);
  const previousPlaceIdRef = useRef<string | null>(null);
  const [error, setError] = useState<string | null>(null);
  const [errorType, setErrorType] = useState<"ZERO_RESULTS" | "UNKNOWN_ERROR" | "429" | "INVALID_PANO" | null>(null);
  const [retryCount, setRetryCount] = useState(0);
  const [isSearchingFallback, setIsSearchingFallback] = useState(false);

  useEffect(() => {
    if (!panoramaRef.current) return;

    if (import.meta.env.MODE === "development") {
      logDebugInfo();
      const apiKeyCheck = checkApiKeyInUrl();
      console.log("API Key in URL:", apiKeyCheck);
      console.log("Current place:", place?.name_en || "No place selected");
    }

    if (typeof google === "undefined" || !google.maps || !google.maps.StreetViewPanorama) {
      console.warn("Google Maps API not loaded or Street View not available.");
      setError("Google Maps API не завантажено");
      return;
    }

    if (!place) {
      if (panoramaInstanceRef.current) {
        panoramaInstanceRef.current.setVisible(false);
      }
      previousPlaceIdRef.current = null;
      return;
    }

    const placeChanged = previousPlaceIdRef.current !== place.id;
    if (!placeChanged && panoramaInstanceRef.current) {
      return;
    }

    previousPlaceIdRef.current = place.id;

    if (!streetViewServiceRef.current) {
      streetViewServiceRef.current = new google.maps.StreetViewService();
    }

    const findNearestPanorama = (
      lat: number,
      lng: number,
      radii: number[],
      onSuccess: (panoId: string, position?: google.maps.LatLng) => void,
      onFailure: () => void
    ) => {
      let currentRadiusIndex = 0;
      let searchCompleted = false;

      const tryNextRadius = () => {
        if (searchCompleted) return;

        if (currentRadiusIndex >= radii.length) {
          searchCompleted = true;
          setIsSearchingFallback(false);
          onFailure();
          return;
        }

        const radius = radii[currentRadiusIndex];
        setIsSearchingFallback(true);
        console.log(`Searching for panorama within ${radius}m radius...`);

        streetViewServiceRef.current!.getPanorama(
          { location: { lat, lng }, radius },
          (data, status) => {
            if (searchCompleted) return;

            if (status === google.maps.StreetViewStatus.OK && data?.location?.pano) {
              searchCompleted = true;
              setIsSearchingFallback(false);
              onSuccess(data.location.pano, data.location.latLng || undefined);
            } else {
              currentRadiusIndex++;
              tryNextRadius();
            }
          }
        );
      };

      tryNextRadius();
    };

    const setPanoramaById = (panoId: string, onFailure: () => void) => {
      const pov = place.pov ?? { heading: 0, pitch: 0 };
      streetViewServiceRef.current!.getPanorama(
        { pano: panoId },
        (data: google.maps.StreetViewPanoramaData | null, status: google.maps.StreetViewStatus) => {
          if (status === google.maps.StreetViewStatus.OK && data?.location?.pano && panoramaInstanceRef.current) {
            panoramaInstanceRef.current.setPano(data.location.pano);
            panoramaInstanceRef.current.setPov(pov);
            panoramaInstanceRef.current.setVisible(true);
            setError(null);
            setErrorType(null);
          } else {
            onFailure();
          }
        }
      );
    };

    const setPanoramaByLocation = (lat: number, lng: number) => {
      const pov = place.pov ?? { heading: 0, pitch: 0 };
      streetViewServiceRef.current!.getPanorama(
        { location: { lat, lng }, radius: 50 },
        (data: google.maps.StreetViewPanoramaData | null, status: google.maps.StreetViewStatus) => {
          if (status === google.maps.StreetViewStatus.OK && data?.location?.pano && panoramaInstanceRef.current) {
            panoramaInstanceRef.current.setPano(data.location.pano);
            panoramaInstanceRef.current.setPov(pov);
            panoramaInstanceRef.current.setVisible(true);
            setError(null);
            setErrorType(null);
          } else if (status === google.maps.StreetViewStatus.ZERO_RESULTS) {
            findNearestPanorama(
              lat,
              lng,
              [50, 100, 500, 1000],
              (panoId) => {
                if (panoramaInstanceRef.current) {
                  panoramaInstanceRef.current.setPano(panoId);
                  panoramaInstanceRef.current.setPov(pov);
                  panoramaInstanceRef.current.setVisible(true);
                  setError(null);
                  setErrorType(null);
                }
              },
              () => {
                setError(`Street View недоступний для "${place.name_en}". Спробуйте інше місце.`);
                setErrorType("ZERO_RESULTS");
              }
            );
          } else {
            setError("Не вдалося завантажити Street View. Перевірте налаштування API ключа та billing.");
            setErrorType("UNKNOWN_ERROR");
          }
        }
      );
    };

    const initializePanorama = () => {
      if (!panoramaRef.current || !place) return;

      if (!panoramaInstanceRef.current) {
        try {
          const pov = place.pov ?? { heading: 0, pitch: 0 };
          panoramaInstanceRef.current = new google.maps.StreetViewPanorama(panoramaRef.current, {
            position: { lat: place.lat, lng: place.lng },
            pov,
            zoom: 1,
            visible: true,
          });

          panoramaInstanceRef.current.addListener("error", (status: google.maps.StreetViewStatus) => {
            const resources = window.performance.getEntriesByType("resource") as PerformanceResourceTiming[];
            const has429 = resources.some((entry: any) => {
              const name = entry.name || "";
              const statusCode = (entry as any).responseStatus || entry.status || 0;
              return (name.includes("lh3.ggpht.com") || name.includes("googleapis.com")) && (statusCode === 429 || name.includes("429"));
            });

            if (has429) {
              setErrorType("429");
              setError(
                "Досягнуто ліміту запитів до Google Maps API (429). Можливі причини:\n1) Billing не повністю налаштований\n2) Безкоштовний ліміт вичерпано\n3) Забагато запитів за короткий час"
              );
              if (retryCount < 2) {
                setTimeout(() => {
                  setRetryCount((prev) => prev + 1);
                  if (panoramaInstanceRef.current) {
                    panoramaInstanceRef.current.setVisible(false);
                    panoramaInstanceRef.current = null;
                  }
                  setTimeout(initializePanorama, 4000);
                }, 2000);
              }
              return;
            }

            if (status === google.maps.StreetViewStatus.ZERO_RESULTS) {
              setErrorType("ZERO_RESULTS");
              setError(`Street View недоступний для "${place.name_en}".`);
            } else {
              setErrorType("UNKNOWN_ERROR");
              setError("Не вдалося завантажити Street View. Перевірте ключ та billing.");
            }
          });

          panoramaInstanceRef.current.addListener("pano_changed", () => {
            setError(null);
            setErrorType(null);
            setIsSearchingFallback(false);
          });
        } catch (err) {
          console.error("Error initializing Street View:", err);
          setError("Помилка ініціалізації Street View");
          setErrorType("UNKNOWN_ERROR");
          return;
        }
      }

      // Try pano_id first (if provided), else use coordinates
      if (place.pano_id) {
        setPanoramaById(place.pano_id, () => {
          setErrorType("INVALID_PANO");
          console.warn("pano_id not valid, falling back to coordinates");
          setPanoramaByLocation(place.lat, place.lng);
        });
      } else {
        setPanoramaByLocation(place.lat, place.lng);
      }
    };

    const timer = setTimeout(() => {
      initializePanorama();
    }, 100);

    return () => clearTimeout(timer);
  }, [place, retryCount]);

  if (isSearchingFallback) {
    return (
      <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center p-8 max-w-md">
          <div className="animate-spin rounded-full h-12 w-12 border-b-2 border-white mx-auto mb-4"></div>
          <h2 className="text-xl font-bold mb-2">Пошук найближчої панорами...</h2>
          <p className="text-sm text-gray-300">Шукаємо доступний Street View поблизу</p>
        </div>
      </div>
    );
  }

  if (error) {
    const getErrorMessage = () => {
      switch (errorType) {
        case "ZERO_RESULTS":
          return {
            title: "Street View недоступний",
            description: error,
            solutions: ["Спробуйте інше місце", "Перегляньте локацію на Google Maps"],
            link: place ? `https://www.google.com/maps?q=${place.lat},${place.lng}` : null,
          };
        case "429":
          return {
            title: "Ліміт запитів досягнуто",
            description: error,
            solutions: ["Зачекайте кілька хвилин", "Перевірте налаштування billing в Google Cloud Console"],
            link: "https://console.cloud.google.com/project/_/billing/enable",
          };
        case "INVALID_PANO":
          return {
            title: "pano_id не дійсний",
            description: "pano_id не спрацював, використовуємо координати.",
            solutions: ["Перевірте pano_id", "Спробуйте інше місце"],
            link: place ? place.photo_sphere_url || `https://www.google.com/maps?q=${place.lat},${place.lng}` : null,
          };
        case "UNKNOWN_ERROR":
        default:
          return {
            title: "Помилка завантаження Street View",
            description: error,
            solutions: ["Перевірте налаштування API ключа", "Перевірте чи увімкнено billing", "Перезавантажте сторінку"],
            link: "https://console.cloud.google.com/project/_/billing/enable",
          };
      }
    };

    const errorInfo = getErrorMessage();

    return (
      <div className="w-full h-full absolute inset-0 flex items-center justify-center bg-gray-900 text-white">
        <div className="text-center p-8 max-w-md">
          <h2 className="text-2xl font-bold mb-4">{errorInfo.title}</h2>
          <p className="mb-4 text-gray-300 whitespace-pre-line">{errorInfo.description}</p>
          <div className="text-sm text-gray-300 space-y-2">
            <p className="font-semibold">Можливі рішення:</p>
            <ul className="list-disc list-inside text-left space-y-1">
              {errorInfo.solutions.map((solution, index) => (
                <li key={index}>{solution}</li>
              ))}
            </ul>
            {errorInfo.link && (
              <p className="mt-4">
                <a
                  href={errorInfo.link}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="text-blue-400 hover:text-blue-300 underline"
                >
                  {errorType === "ZERO_RESULTS" ? "Переглянути на Google Maps →" : "Увімкнути Billing →"}
                </a>
              </p>
            )}
          </div>
        </div>
      </div>
    );
  }

  return (
    <div
      ref={panoramaRef}
      className="w-full h-full absolute inset-0"
      aria-label={place ? `Street View of ${place.name_en}` : "Street View"}
    />
  );
}
