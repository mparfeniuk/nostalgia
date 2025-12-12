import React from "react";
import ReactDOM from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Load Google Maps API
const loadGoogleMaps = () => {
  if (typeof google !== "undefined" && google.maps) {
    return Promise.resolve(true);
  }

  const script = document.createElement("script");
  const apiKey = import.meta.env.VITE_GOOGLE_MAPS_API_KEY;
  
  if (!apiKey) {
    console.error("VITE_GOOGLE_MAPS_API_KEY is not set in .env file");
    return Promise.reject(new Error("Google Maps API key is missing"));
  }
  
  script.src = `https://maps.googleapis.com/maps/api/js?key=${apiKey}&libraries=places`;
  script.async = true;
  script.defer = true;
  document.head.appendChild(script);
  
  return new Promise((resolve, reject) => {
    script.onload = () => resolve(true);
    script.onerror = () => reject(new Error("Failed to load Google Maps API"));
  });
};

loadGoogleMaps()
  .then(() => {
    ReactDOM.createRoot(document.getElementById("root")!).render(
      <React.StrictMode>
        <App />
      </React.StrictMode>
    );
  })
  .catch((error) => {
    console.error("Error loading Google Maps:", error);
    ReactDOM.createRoot(document.getElementById("root")!).render(
      <div className="flex items-center justify-center h-screen bg-gray-100">
        <div className="text-center p-8 bg-white rounded-lg shadow-lg">
          <h1 className="text-2xl font-bold text-gray-800 mb-4">
            Помилка завантаження / Loading Error
          </h1>
          <p className="text-gray-600 mb-2">
            Не вдалося завантажити Google Maps API.
          </p>
          <p className="text-gray-600">
            Failed to load Google Maps API.
          </p>
          <p className="text-sm text-gray-500 mt-4">
            Перевірте, чи встановлено VITE_GOOGLE_MAPS_API_KEY в файлі .env
          </p>
        </div>
      </div>
    );
  });

