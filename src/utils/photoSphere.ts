/**
 * Утиліти для роботи з Photo Spheres (360 панорами)
 */

/**
 * Витягує pano_id з Google Maps URL
 * 
 * @param url - Google Maps URL з Photo Sphere
 * @returns pano_id або null якщо не знайдено
 * 
 * @example
 * extractPanoIdFromUrl("https://www.google.com/maps/...1sCIHM0ogKEICAgICMkP-tZQ!2e10...")
 * // Returns: "CIHM0ogKEICAgICMkP-tZQ"
 */
export function extractPanoIdFromUrl(url: string): string | null {
  try {
    // Pattern 1: !1s{pano_id}!2e10
    const pattern1 = /!1s([^!]+)!2e10/;
    const match1 = url.match(pattern1);
    if (match1 && match1[1]) {
      return match1[1];
    }

    // Pattern 2: pano={pano_id}
    const pattern2 = /[?&]pano=([^&]+)/;
    const match2 = url.match(pattern2);
    if (match2 && match2[1]) {
      return decodeURIComponent(match2[1]);
    }

    // Pattern 3: data=!3m...1s{pano_id}...
    const pattern3 = /data=[^!]*!3m[^!]*!1s([^!]+)/;
    const match3 = url.match(pattern3);
    if (match3 && match3[1]) {
      return match3[1];
    }

    return null;
  } catch (error) {
    console.error('Error extracting pano_id from URL:', error);
    return null;
  }
}

/**
 * Перевіряє чи URL містить Photo Sphere
 */
export function isPhotoSphereUrl(url: string): boolean {
  return url.includes('google.com/maps') && (
    url.includes('!1s') || 
    url.includes('pano=') ||
    url.includes('3m8') || // Photo Sphere marker in URL
    url.includes('photo')
  );
}

/**
 * Валідує pano_id формат
 */
export function isValidPanoId(panoId: string): boolean {
  // Google pano IDs зазвичай містять букви, цифри та спеціальні символи
  // Мінімальна довжина приблизно 10-20 символів
  return panoId.length >= 10 && panoId.length <= 100 && /^[A-Za-z0-9_-]+$/.test(panoId);
}

