export interface AdminUser {
  id: number;
  email: string;
  name: string;
  role: 'admin';
  lastLoginAt: string | null;
  createdAt: string;
  updatedAt: string;
}

export interface AdminLoginRequest {
  email: string;
  password: string;
}

export interface AdminAuthResponse {
  token: string;
  user: AdminUser;
}
