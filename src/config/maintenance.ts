/**
 * Developer-controlled Maintenance Mode Configuration.
 * 
 * Controlled directly through Antigravity:
 * - When `enabled: true`, the premium "Website Under Maintenance" screen is shown to all visitors.
 * - When `enabled: false`, the website is fully active and accessible.
 */
export const MAINTENANCE_CONFIG = {
  enabled: false, // Maintenance mode OFF – website fully accessible
  title: "Website Under Maintenance",
  message: "We're currently updating our website to improve your experience. Please check back soon!"
};

/**
 * Developer Preview Bypass:
 * Allows developers and administrators to visually inspect and test the application
 * in real-time while keeping public Maintenance Mode strictly active.
 * 
 * Usage:
 * - Append `?preview=dev` to the URL to unlock preview mode.
 * - Append `?preview=exit` or click "Exit Preview" to restore the maintenance screen.
 */
export function isMaintenanceActive(): boolean {
  if (!MAINTENANCE_CONFIG.enabled) return false;

  if (typeof window !== 'undefined') {
    try {
      const params = new URLSearchParams(window.location.search);
      const previewParam = params.get('preview');

      if (previewParam === 'exit') {
        localStorage.removeItem('ECS_PREVIEW_TOKEN');
        return true;
      }

      if (previewParam === 'dev' || previewParam === 'true') {
        localStorage.setItem('ECS_PREVIEW_TOKEN', 'dev');
        return false;
      }

      if (localStorage.getItem('ECS_PREVIEW_TOKEN') === 'dev') {
        return false;
      }
    } catch {
      // Fallback to active maintenance if localStorage or window is inaccessible
      return true;
    }
  }

  return true;
}
