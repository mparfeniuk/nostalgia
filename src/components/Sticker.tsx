import { Thought } from "../types";

const PASTEL_COLORS = [
  "bg-pink-200",
  "bg-blue-200",
  "bg-green-200",
  "bg-yellow-200",
  "bg-purple-200",
];

export function createStickerOverlay(
  thought: Thought,
  lat: number,
  lng: number,
  map: google.maps.Map
): google.maps.OverlayView {
  const colorIndex = Math.abs(thought.id.split("").reduce((a, b) => a + b.charCodeAt(0), 0)) % PASTEL_COLORS.length;
  const colorClass = PASTEL_COLORS[colorIndex];

  const overlay = new google.maps.OverlayView() as google.maps.OverlayView & { div?: HTMLDivElement };
  
  overlay.onAdd = function () {
    const div = document.createElement("div");
    div.className = `sticker-overlay ${colorClass} p-3 rounded-lg shadow-lg max-w-[180px] cursor-pointer hover:shadow-xl transition-shadow border border-white/50`;
    div.innerHTML = `
      <div class="text-sm text-gray-800 break-words">${thought.text}</div>
      <div class="text-xs text-gray-500 mt-2">${new Date(thought.createdAt).toLocaleDateString()}</div>
    `;
    
    div.addEventListener("click", () => {
      // Show popup with thought details
      const popup = document.createElement("div");
      popup.className = "fixed inset-0 bg-black/50 backdrop-blur-sm z-50 flex items-center justify-center";
      popup.innerHTML = `
        <div class="bg-white rounded-lg shadow-xl p-6 max-w-md mx-4">
          <h3 class="text-lg font-semibold mb-2 text-gray-800">Думка / Thought</h3>
          <p class="text-gray-700 mb-4">${thought.text}</p>
          <p class="text-sm text-gray-500">${new Date(thought.createdAt).toLocaleString()}</p>
          <button class="mt-4 px-4 py-2 bg-blue-500 text-white rounded-lg hover:bg-blue-600 transition-colors">
            Закрити / Close
          </button>
        </div>
      `;
      
      popup.querySelector("button")?.addEventListener("click", () => {
        document.body.removeChild(popup);
      });
      
      document.body.appendChild(popup);
    });

    overlay.div = div;
    const panes = overlay.getPanes();
    if (panes) {
      panes.overlayMouseTarget.appendChild(div);
    }
  };

  overlay.onRemove = function () {
    if (overlay.div && overlay.div.parentNode) {
      overlay.div.parentNode.removeChild(overlay.div);
    }
  };

  overlay.draw = function () {
    const projection = overlay.getProjection();
    if (!projection || !overlay.div) return;

    const position = new google.maps.LatLng(lat, lng);
    const point = projection.fromLatLngToDivPixel(position);
    
    if (point) {
      overlay.div.style.left = point.x - 90 + "px";
      overlay.div.style.top = point.y - 20 + "px";
      overlay.div.style.position = "absolute";
    }
  };

  overlay.setMap(map);
  return overlay;
}

