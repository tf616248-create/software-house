import type { User } from "./User";

// בקשת התחברות
 interface AuthRequest {
    email: string;
    password: string;
  }
  
  // תגובה מהשרת לאחר התחברות מוצלחת
  interface AuthResponse {
    token: string;
    user: User;
  }
  
  // בקשת רישום (לקוח רגיל)
   interface RegisterRequest {
    name: string;
    email: string;
    password: string;
  }
  
  // יצירת משתמש על ידי מנהל (כולל תפקיד)
   interface CreateUserAdmin extends RegisterRequest {
    role: 'customer' | 'agent' | 'admin';
   }
   export type { AuthRequest, RegisterRequest, CreateUserAdmin, AuthResponse };