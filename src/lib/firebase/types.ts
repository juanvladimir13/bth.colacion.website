export type UserRole = 'admin' | 'control' | 'locutor';

export interface IMockAuthUser {
  correo: string;
  contrasena: string;
  rol: UserRole;
}

export interface IUserProfile {
  correo: string;
  rol: UserRole;
}
