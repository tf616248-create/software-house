interface User {
  id: number;
  name: string;
  email: string;
  role: UserRole;
  createdAt: string;
}
type UserRole = "admin" | "agent" | "customer";

export type { User, UserRole };
