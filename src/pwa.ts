import { registerSW } from 'virtual:pwa-register';

const CACHE_MAX_AGE_MS = 6 * 60 * 60 * 1000; // 6 horas
const CHECK_INTERVAL_MS = 15 * 60 * 1000; // 15 minutos
const NETWORK_TIMEOUT_MS = 5000;
const REACHABILITY_RETRY_COOLDOWN_MS = 60 * 1000; // 1 minuto tras fallo de red
const LAST_CACHE_UPDATE_KEY = 'pwa:last-cache-update';
const WORKBOX_EXPIRATION_DB = 'workbox-expiration';

let isPurging = false;
let isCheckingUpdate = false;
let isReloading = false;
let lastFailedReachabilityAt = 0;
let swRegistration: ServiceWorkerRegistration | undefined;

function reloadOnce(): void {
  if (isReloading) return;
  isReloading = true;
  window.location.reload();
}

function readLastCacheUpdate(): number | null {
  try {
    const raw = window.localStorage.getItem(LAST_CACHE_UPDATE_KEY);
    if (!raw) return null;
    const timestamp = Number(raw);
    return Number.isFinite(timestamp) && timestamp > 0 ? timestamp : null;
  } catch {
    return null;
  }
}

function writeLastCacheUpdate(timestamp = Date.now()): boolean {
  try {
    window.localStorage.setItem(LAST_CACHE_UPDATE_KEY, String(timestamp));
    return true;
  } catch {
    return false;
  }
}

function clearLastCacheUpdate(): void {
  try {
    window.localStorage.removeItem(LAST_CACHE_UPDATE_KEY);
  } catch {
    // Ignorar si localStorage no está disponible
  }
}

function isCacheExpired(now = Date.now()): boolean {
  const lastUpdate = readLastCacheUpdate();
  if (lastUpdate === null) return false;

  if (lastUpdate > now) {
    writeLastCacheUpdate(now);
    return false;
  }

  return now - lastUpdate >= CACHE_MAX_AGE_MS;
}

async function canReachServer(): Promise<boolean> {
  if (!navigator.onLine) return false;
  if (
    lastFailedReachabilityAt > 0 &&
    Date.now() - lastFailedReachabilityAt < REACHABILITY_RETRY_COOLDOWN_MS
  ) {
    return false;
  }

  const controller = new AbortController();
  const timeoutId = window.setTimeout(() => controller.abort(), NETWORK_TIMEOUT_MS);

  try {
    const response = await fetch(`/sw.js?_=${Date.now()}`, {
      cache: 'no-store',
      signal: controller.signal,
    });
    const contentType = response.headers.get('content-type') ?? '';
    const ok = response.ok && /javascript/i.test(contentType);
    lastFailedReachabilityAt = ok ? 0 : Date.now();
    return ok;
  } catch {
    lastFailedReachabilityAt = Date.now();
    return false;
  } finally {
    window.clearTimeout(timeoutId);
  }
}

function clearWorkboxExpirationDb(): Promise<void> {
  if (!('indexedDB' in window)) return Promise.resolve();

  return new Promise((resolve) => {
    const fallbackTimer = window.setTimeout(resolve, 500);
    const finish = () => {
      window.clearTimeout(fallbackTimer);
      resolve();
    };

    try {
      const request = window.indexedDB.deleteDatabase(WORKBOX_EXPIRATION_DB);
      request.onsuccess = finish;
      request.onerror = finish;
      request.onblocked = finish;
    } catch {
      finish();
    }
  });
}

async function purgeExpiredCacheIfNeeded(): Promise<boolean> {
  if (isPurging) return false;
  if (!('serviceWorker' in navigator) || !('caches' in window)) return false;

  const lastUpdate = readLastCacheUpdate();
  if (lastUpdate === null) {
    writeLastCacheUpdate();
    return false;
  }

  if (!isCacheExpired()) return false;

  isPurging = true;
  try {
    const reachable = await canReachServer();
    if (!reachable) return false;

    if (!isCacheExpired()) return false;

    const [registrations, cacheNames] = await Promise.all([
      navigator.serviceWorker.getRegistrations(),
      caches.keys(),
    ]);

    if (registrations.length === 0 && cacheNames.length === 0) {
      writeLastCacheUpdate();
      return false;
    }

    await Promise.all(registrations.map((registration) => registration.unregister()));
    await Promise.all(cacheNames.map((cacheName) => caches.delete(cacheName)));
    await clearWorkboxExpirationDb();

    if (!writeLastCacheUpdate()) {
      clearLastCacheUpdate();
    }

    console.info('[PWA] Caché expirada (>6 h) eliminada. Recargando desde red.');
    return true;
  } catch (error) {
    console.error('[PWA] Error al limpiar la caché expirada:', error);
    return false;
  } finally {
    isPurging = false;
  }
}

async function checkForSwUpdate(): Promise<void> {
  if (isPurging || isCheckingUpdate || isReloading) return;
  if (!navigator.onLine || !swRegistration) return;
  if (swRegistration.installing || swRegistration.waiting) return;

  isCheckingUpdate = true;
  try {
    await swRegistration.update();
  } catch {
    // Ignorar errores transitorios de red durante la verificación
  } finally {
    isCheckingUpdate = false;
  }
}

async function checkCacheAndUpdates(): Promise<void> {
  const purged = await purgeExpiredCacheIfNeeded();
  if (purged) {
    reloadOnce();
    return;
  }

  await checkForSwUpdate();
}

async function initPwa(): Promise<void> {
  const purged = await purgeExpiredCacheIfNeeded();
  if (purged) {
    reloadOnce();
    return;
  }

  registerSW({
    immediate: true,
    updateViaCache: 'none',
    onRegisteredSW(_swScriptUrl, registration) {
      swRegistration = registration;
    },
    onOfflineReady() {
      writeLastCacheUpdate();
      console.info('[PWA] Aplicación lista para funcionar sin conexión.');
    },
    onNeedReload() {
      writeLastCacheUpdate();
      reloadOnce();
    },
    onRegisterError(error) {
      console.error('[PWA] Error al registrar el Service Worker:', error);
    },
  });

  document.addEventListener('visibilitychange', () => {
    if (document.visibilityState === 'visible') {
      void checkCacheAndUpdates();
    }
  });

  window.addEventListener('online', () => {
    lastFailedReachabilityAt = 0;
    void checkCacheAndUpdates();
  });

  window.setInterval(() => {
    if (document.visibilityState === 'visible') {
      void checkCacheAndUpdates();
    }
  }, CHECK_INTERVAL_MS);
}

void initPwa();
