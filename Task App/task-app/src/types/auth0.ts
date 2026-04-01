/**
 * Auth0 User Data Types
 * Defines TypeScript interfaces for Auth0 authentication and user profiles
 */

export interface Auth0User {
  sub: string; // Unique identifier for the user
  aud?: string;
  name?: string; // User's full name
  given_name?: string;
  family_name?: string;
  nickname?: string;
  preferred_username?: string;
  profile?: string;
  picture?: string; // URL to user's profile picture
  updated_at?: string;
  email?: string; // User's email address
  email_verified?: boolean;
  email_verified_updated_at?: string;
  iss?: string;
  iat?: number;
  exp?: number;
  nonce?: string;
  [key: string]: string | number | boolean | null | undefined; // Allow custom claims
}

export interface Auth0Config {
  domain: string;
  clientId: string;
  callbackUrl: string;
}

export interface AuthContextValue {
  isAuthenticated: boolean;
  isLoading: boolean;
  user: Auth0User | undefined;
  loginWithPopup: () => Promise<void>;
  logout: (options?: { returnTo?: string }) => void;
}

export interface LoginError extends Error {
  error: string;
  error_description?: string;
  state?: string;
}
