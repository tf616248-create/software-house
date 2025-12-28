import React, { createContext, useContext, useEffect, useState } from "react";
import type { AuthResponse } from "../models/Auth";
import type { User, UserRole } from "../models/User";

interface AuthContextType {
    user:User|null;
    isAuthenticated: boolean;
    login: (data: AuthResponse) => void;  // פונקציה שמקבלת את התגובה מהשרת    logout: () => void;
    logout: () => void;
    isLoading: boolean;
}
export const AuthContext = createContext<AuthContextType | undefined>(undefined);
export const AuthProvider=({children}: {children: React.ReactNode})=>
{
const [user,setUser]=useState<User|null>(null);    
const [isLoading,setIsLoading]=useState<boolean>(true);

const normalizeRole = (role: unknown): UserRole | null => {
    if (typeof role !== 'string') return null;
    const r = role.toLowerCase();
    if (r === 'admin' || r === 'agent' || r === 'customer') return r;
    return null;
}

const normalizeUser = (u: any): User | null => {
    if (!u) return null;
    const role = normalizeRole(u.role);
    if (!role) return null;
    return { ...u, role } as User;
}

useEffect(()=>{
    const savedUser=localStorage.getItem("user");
    const token=localStorage.getItem("token");
    if(savedUser && token)
    {
        setUser (normalizeUser(JSON.parse(savedUser)));
    }
    setIsLoading(false);
},[]);


const login=(data:AuthResponse)=>
{
   setUser(normalizeUser(data.user));
   localStorage.setItem("token",data.token);
   localStorage.setItem("user",JSON.stringify(normalizeUser(data.user)));
    
}
const logout=()=>
{
   setUser (null);
   localStorage.removeItem("token");
   localStorage.removeItem("user");
   }
return(
    <AuthContext.Provider value={{user,isAuthenticated:!!user, login, logout, isLoading}}>
        {children}
    </AuthContext.Provider>
);
};
export const useAuth = () => {
    const context = useContext(AuthContext);
    if (!context) {
        throw new Error("useAuth must be used within an AuthProvider");
    }
    return context;
};