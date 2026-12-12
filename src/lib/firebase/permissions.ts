import type { UserRole } from './types';

export type AdminRouteKey = 'control' | 'locutor' | 'registro';

export const ROUTE_PERMISSIONS: Record<AdminRouteKey, readonly UserRole[]> = {
  control: ['admin', 'control', 'locutor'],
  locutor: ['admin', 'locutor'],
  registro: ['admin'],
};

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
  if (pathname === '/admin/registro' || pathname.startsWith('/admin/registro/')) {
    return 'registro';
  }
  return null;
}

export function isSafeInternalAdminPath(target: string): boolean {
  return target.startsWith('/admin/') && !target.startsWith('//') && !target.includes('://');
}

export function canAccessPath(rol: UserRole | null, target: string): boolean {
  if (!isSafeInternalAdminPath(target)) return false;
  const pathname = target.split(/[?#]/, 1)[0];
  const key = resolveAdminRouteKey(pathname);
  if (!key) return false;
  return canAccessRoute(rol, key);
}
