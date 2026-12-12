import type { UserRole } from './types';

export type AdminRouteKey = 'control' | 'locutor';

export const ROUTE_PERMISSIONS: Record<AdminRouteKey, readonly UserRole[]> = {
  control: ['admin', 'control', 'locutor'],
  locutor: ['admin', 'locutor'],
};

const DUMMY_ORIGIN = 'https://actograduacion-bthsanjulian.web.app';

export function canAccessRoute(rol: UserRole | null, route: AdminRouteKey): boolean {
  if (!rol) return false;
  return ROUTE_PERMISSIONS[route].includes(rol);
}

export function resolveAdminRouteKey(pathname: string): AdminRouteKey | null {
  if (pathname === '/admin/control' || pathname.startsWith('/admin/control/')) {
    return 'control';
  }
  if (pathname === '/admin/locutor' || pathname.startsWith('/admin/locutor/')) {
    return 'locutor';
  }
  return null;
}

export function isSafeInternalAdminPath(target: string): boolean {
  if (!target.startsWith('/admin/') || target.startsWith('//') || target.includes('\\')) {
    return false;
  }

  try {
    const parsed = new URL(target, DUMMY_ORIGIN);
    return parsed.origin === DUMMY_ORIGIN && resolveAdminRouteKey(parsed.pathname) !== null;
  } catch {
    return false;
  }
}

export function canAccessPath(rol: UserRole | null, target: string): boolean {
  if (!isSafeInternalAdminPath(target)) return false;
  const parsed = new URL(target, DUMMY_ORIGIN);
  const key = resolveAdminRouteKey(parsed.pathname);
  if (!key) return false;
  return canAccessRoute(rol, key);
}
