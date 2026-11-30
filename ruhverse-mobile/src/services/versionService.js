const appConfig = require('../../app.json');

const VERSION_CHECK_URL = 'https://ruhverse.online/api/app-version';
const DEFAULT_PLAY_STORE_URL =
  'https://play.google.com/store/apps/details?id=com.ruhverse.app';

export function getCurrentAppVersion() {
  return appConfig?.expo?.version || '1.0.0';
}

/**
 * Compares two semver strings (e.g., "1.0.0" vs "1.2.0").
 * Returns -1 if a < b, 1 if a > b, 0 if equal.
 */
export function compareVersions(a, b) {
  const pa = String(a || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const pb = String(b || '0.0.0').replace(/^v/i, '').split('.').map((n) => parseInt(n, 10) || 0);
  const len = Math.max(pa.length, pb.length, 3);

  for (let i = 0; i < len; i++) {
    const na = pa[i] || 0;
    const nb = pb[i] || 0;
    if (na < nb) return -1;
    if (na > nb) return 1;
  }
  return 0;
}

export async function checkForAppUpdate() {
  const currentVersion = getCurrentAppVersion();
  const controller = new AbortController();
  const timeoutId = setTimeout(() => controller.abort(), 6000);

  try {
    const res = await fetch(VERSION_CHECK_URL, { signal: controller.signal });
    clearTimeout(timeoutId);
    if (!res.ok) return { updateAvailable: false, currentVersion };

    const data = await res.json();
    const latestVersion = data?.latestVersion || currentVersion;
    const minSupported = data?.minSupportedVersion || currentVersion;

    const updateAvailable = compareVersions(currentVersion, latestVersion) < 0;
    const forceUpdate =
      Boolean(data?.forceUpdate && updateAvailable) ||
      compareVersions(currentVersion, minSupported) < 0;

    return {
      updateAvailable,
      forceUpdate,
      currentVersion,
      latestVersion,
      playStoreUrl: data?.playStoreUrl || DEFAULT_PLAY_STORE_URL,
      releaseNotes: data?.releaseNotes || '',
    };
  } catch (_) {
    clearTimeout(timeoutId);
    return { updateAvailable: false, currentVersion };
  }
}
