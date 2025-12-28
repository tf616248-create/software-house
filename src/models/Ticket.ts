// 1. הישות המלאה - לקריאה בלבד מהשרת והצגה ב-UI
interface Ticket {
    id: number;
    subject: string;
    description: string;
    status_id: number | null;
    priority_id: number | null;
    status_name: string | null;
    priority_name: string | null;
    created_by: number;
    assigned_to: number | null;
    created_at: string;
    updated_at: string | null;
  }
  
  // 2.יצירת טיקט חדש 
 interface TicketCreate {
    subject: string;    
    description: string;  
    status_id: number;
    priority_id: number;
    assigned_to: number;
  }
  
  // 3. עדכון טיקט   
 interface TicketUpdate {
    status_id: number;    
    priority_id: number;  
    assigned_to: number;  
  }
  export type { Ticket, TicketCreate, TicketUpdate };