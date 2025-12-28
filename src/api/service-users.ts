import { BASE_URL } from "../config/api";
import axios, {type AxiosResponse } from 'axios';
import {type User } from "../models/User";


const getUsers=async () => {
    let response: AxiosResponse<User[]> | null = null;
       try{
        response = await axios.get<User[]>(`${BASE_URL}/users`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
        

       }
       catch(error)
       {
        console.error("Fetching users failed:", error);
       }
return response ? response.data : [];
}

const getUserById=async (id:number) => {
    let response: AxiosResponse<User> | null = null;
    try{
     response = await axios.get<User>(`${BASE_URL}/users/${id}`, {
         headers: {
             Authorization: `Bearer ${localStorage.getItem("token") || ""}`
         }
     });
     

    }
    catch(error)
    {
     console.error("Fetching user by ID failed:", error);
    }
    return response ? response.data : null;
}
const createUser=async (name:string, email:string, password:string,role:string) => {
    let response: AxiosResponse<User> | null = null;
    try{
     response = await axios.post<User>(`${BASE_URL}/users`, {name, email, password,role}, {
         headers: {
             Authorization: `Bearer ${localStorage.getItem("token") || ""}`
         }
     });
     

    }
    catch(error)
    {
     console.error("Creating user failed:", error);
    }
}
export {getUsers, getUserById, createUser};