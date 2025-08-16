export interface AuthResponse {
  token: string;
  username: string;
  email: string;
  roles: string[];
  expiration: Date;
}