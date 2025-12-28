import { Navigate, Outlet } from "react-router-dom";
import { useAuth } from "../context/auth-context";
import type { UserRole } from "../models/User";
import LoadingScreen from "../components/common/LoadingScreen";

interface RoleGuardProps{
    allowedRoles:UserRole[];
}

const RoleGuard=({allowedRoles}:RoleGuardProps)=>
{
    const {user,isLoading}=useAuth();
    if(isLoading){
        return <LoadingScreen message="Loading..." />;
    }
    if(!user){
        return <Navigate to="/login" replace/>
    }
    if(!allowedRoles.includes(user.role)){
        return <Navigate to="/unauthorized" replace/>
    }
    return <Outlet/>

}
export default RoleGuard;