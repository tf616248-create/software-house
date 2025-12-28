import axios,{type AxiosResponse} from "axios";
// import  Ticket from "../models/Ticket.ts";
import type { Ticket } from "../models/Ticket";
import { BASE_URL } from "../config/api";
const getTickets = async () => {
    let response: AxiosResponse<Ticket[]> | null = null;
    try {
        response = await axios.get<Ticket[]>(`${BASE_URL}/tickets`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
    } catch (error) {
        console.error("Fetching tickets failed:", error);
    }
    return response ? response.data : [];
}
const getTicketById = async (id: number) => {
    let response: AxiosResponse<Ticket> | null = null;
    try {
        response = await axios.get<Ticket>(`${BASE_URL}/tickets/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
    } catch (error) {
        console.error("Fetching ticket by ID failed:", error);
    }
    return response ? response.data : null;
}
const createTicket = async (subject: string, description: string, created_by: number) => {
    let response: AxiosResponse<Ticket> | null = null;
    try {
        response = await axios.post<Ticket>(`${BASE_URL}/tickets`, { subject, description, created_by }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
    } catch (error) {
        console.error("Creating ticket failed:", error);
    }
    return response ? response.data : null;
}
const updateTicket = async (id: number, status_id: number | null, priority_id: number | null, assigned_to: number | null) => {
    let response: AxiosResponse<Ticket> | null = null;
    try {
        response = await axios.patch<Ticket>(`${BASE_URL}/tickets/${id}`, {  status_id, priority_id, assigned_to }, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
    } catch (error) {
        console.error("Updating ticket failed:", error);
    }
    return response ? response.data : null;
}
const deleteTicket = async (id: number) => {
    let success = false;
    try {
        await axios.delete(`${BASE_URL}/tickets/${id}`, {
            headers: {
                Authorization: `Bearer ${localStorage.getItem("token") || ""}`
            }
        });
        success = true;
    } catch (error) {
        console.error("Deleting ticket failed:", error);
    }
    return success;
}
export { getTickets, getTicketById, createTicket, updateTicket, deleteTicket };
