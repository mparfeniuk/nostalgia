export interface Place {
  id: string;
  name_ua: string;
  name_en: string;
  lat: number;
  lng: number;
  photo_sphere_url: string; // URL to Google Maps Photo Sphere or Street View
  pano_id?: string; // Optional panorama ID; fall back to coords when absent
  pov?: {
    heading: number;
    pitch: number;
  }; // Optional initial camera direction
  tooltip?: string; // Optional tooltip text for UI
}

export interface Thought {
  id: string;
  placeId: string;
  text: string;
  createdAt: number;
}

