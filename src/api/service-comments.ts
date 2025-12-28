import axios, { type AxiosResponse } from 'axios';
import { BASE_URL } from "../config/api";
import type { MyComment } from "../models/MyComment";

const getCommentsByTicketId = async (ticketId: number) => {
    try {
        // שים לב: ה-Headers נמצאים בתוך הסוגריים של ה-get
        const response = await axios.get<MyComment[]>(`${BASE_URL}/tickets/${ticketId}/comments`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
        return response.data;
    } catch (error) {
        console.error("Fetching comments by ticket ID failed:", error);
        throw error; // חייב לזרוק את השגיאה בשביל React Query
    }
}

const addComment = async (postId: number, content: string) => {
    try {
        // ב-POST ה-Headers הם הארגומנט השלישי
        const response = await axios.post<MyComment>(
            `${BASE_URL}/tickets/${postId}/comments`, 
            { content }, 
            {
                headers: {
                    Authorization: `Bearer ${localStorage.getItem("token") || ""}`
                }
            }
        );
        return response.data;
    } catch (error) {
        console.error("Adding comment failed:", error);
        throw error;
    }
}

export { getCommentsByTicketId, addComment };