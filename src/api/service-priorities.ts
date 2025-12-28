import axios, {type AxiosResponse } from 'axios';
import { BASE_URL } from "../config/api";
import type Priority from "../models/Priority";


const getPriorities = async () => {
    let response: AxiosResponse<Priority[]> | null = null;
    try {
        response = await axios.get<Priority[]>(`${BASE_URL}/priorities`);
    } catch (error) {
        console.error("Fetching priorities failed:", error);
    }
    return response ? response.data : [];
}
const postPriority = async (name: string) => {
    let response = null;
    try {
        response = await axios.post<Priority>(`${BASE_URL}/priorities`, { name});
    } catch (error) {
        console.error("Creating priority failed:", error);
    }
    return response ? response.data : null;
}
export { getPriorities, postPriority };