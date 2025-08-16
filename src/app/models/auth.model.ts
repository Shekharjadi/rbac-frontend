// src/app/models/auth.model.ts

export interface LoginRequest {
  username: string;
  password: string;
}

export interface RegisterRequest {
  username: string;
  email: string;
  password: string;
}

export interface AuthResponse {
  token: string;
  username: string;
  email?: string; // optional if not always returned
  roles: string[];
  expiration: Date | string;
}
