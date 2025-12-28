import type { User } from "./User";

interface AuthRequest {
  email: string;
  password: string;
}

interface AuthResponse {
  token: string;
  user: User;
}

interface RegisterRequest {
  name: string;
  email: string;
  password: string;
}

interface CreateUserAdmin extends RegisterRequest {
  role: "customer" | "agent" | "admin";
}
export type { AuthRequest, RegisterRequest, CreateUserAdmin, AuthResponse };
