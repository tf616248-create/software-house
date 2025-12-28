
interface MyComment {
    id: number;
    ticket_id: number;
    author_id: number;
    content: string;
    author_name: string;
    author_email: string;
    created_at: string;

 
}
// interface Comment {
//     id: number;
//     ticket_id: number;
//     author_id: number;
//     content: string;
//     author_name: string;
//     author_email: string;
//     created_at: string; 
//   }
  
//   // עבור יצירת תגובה חדשה - רק התוכן נשלח מהלקוח
//   interface CommentCreate {
//     content: string;
//   }
//   export type { Comment, CommentCreate };
export type { MyComment };