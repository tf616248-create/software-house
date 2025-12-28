import axios, { type AxiosResponse } from 'axios';
import { BASE_URL } from "../config/api";
import { type Status } from "../models/Status";

// פונקציית עזר לקבלת ה-Token מהאחסון המקומי
const getAuthHeaders = () => {
    const token = localStorage.getItem("token");
    return {
        headers: {
            Authorization: `Bearer ${token || ""}`
        }
    };
};

const getStatuses = async () => {
    let response: AxiosResponse<Status[]> | null = null;
    try {
        // הוספת ה-headers לקריאת ה-GET
        response = await axios.get<Status[]>(`${BASE_URL}/statuses`, getAuthHeaders());
    } catch (error) {
        console.error("Fetching statuses failed:", error);
    }
    return response ? response.data : [];
}

const postStatus = async (name: string) => {
    let response: AxiosResponse<Status> | null = null;
    try {
        // הוספת ה-headers כפרמטר שלישי בקריאת POST
        response = await axios.post<Status>(
            `${BASE_URL}/statuses`, 
            { name }, 
            getAuthHeaders()
        );
    } catch (error) {
        console.error("Creating status failed:", error);
    }
    return response ? response.data : null;
}

export { getStatuses, postStatus };