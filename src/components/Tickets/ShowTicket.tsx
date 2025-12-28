// // import type { Ticket } from "../../models/Ticket";
// // import { Card, CardContent, CardActions, Typography, Button, Box } from '@mui/material';
// // import CommentIcon from '@mui/icons-material/Comment';
// // import { useEffect, useEffectEvent, useState } from "react";
// // import type { MyComment } from "../../models/MyComment";
// // import { get } from "react-hook-form";
// // import { type getCommentsByTicketId } from "../../api/service-comments";

// // const ShowTicket=(ticket:Ticket )=>{
// //    const [ShowCommends,setShowCommends]=useState(false);
// //    const toggleShowCommends=()=>{
// //     setShowCommends((prev) => !prev);
// //    }
// //    let commends:MyComment[];
// //    useEffect(()=>{
// //       commends=getCommentsByTicketId(ticket.id);

// //    },[]);
// // return(
// // <Card
// //   sx={{
// //     borderRadius: 3,
// //     boxShadow: 3,
// //     transition: '0.2s',
// //     '&:hover': {
// //       boxShadow: 6,
// //     },
// //   }}
// // >
// //   <CardContent>
// //     <Typography variant="h6">{ticket.subject}</Typography>
// //     <Typography color="text.secondary">
// //       {ticket.description}
// //     </Typography>
// //     <Typography color="text.secondary">
// //       {ticket.status_name? `Status: ${ticket.status_name}` : ' '}
// //     </Typography>
// //     <Typography color="text.secondary">
// //       {ticket.updated_at? `Updated At: ${new Date(ticket.updated_at).toLocaleDateString()}` : `Created At: ${new Date(ticket.created_at).toLocaleDateString()}`}
// //     </Typography>
   
// // <Button
// //  onClick={toggleShowCommends}
// //   variant="outlined"
// //   color="error"
// //   startIcon={<CommentIcon />}
// // >
// //  commends
// // </Button>
// // {/* { ShowCommends && (<Box sx={{mt: 2, p: 2, bgcolor: '#f5f5f5', borderRadius: 2,maxHeight: 300, overflowY: 'auto'}}><Typography variant="subtitle1" fontWeight="bold">Commends:</Typography> */}
// // {ShowCommends && <TicketComments ticketId={ticket.id}/>}
// // {/* </Box>)} */}
// //   </CardContent>
// // </Card>
// // )

// // }
// // export default ShowTicket;


// import type { Ticket } from "../../models/Ticket";
// import { Card, CardContent, Typography, Button } from '@mui/material';
// import CommentIcon from '@mui/icons-material/Comment';
// import { useState } from "react";
// import {TicketComments } from "./TicketComments.tsx"; // ייבוא הקומפוננטה החדשה

// const ShowTicket = (ticket: Ticket) => {
//   // ניהול מצב התצוגה של אזור התגובות (פתוח/סגור)
//   const [showComments, setShowComments] = useState(false);

//   const toggleComments = () => {
//     setShowComments(prev => !prev);
//   };

//   return (
//     <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 2 }}>
//       <CardContent>
//         {/* פרטי הטיקט */}
//         <Typography variant="h6" gutterBottom>{ticket.subject}</Typography>
//         <Typography variant="body2" color="text.secondary" paragraph>
//           {ticket.description}
//         </Typography>
        
//         <Typography variant="caption" display="block" color="text.secondary">
//           סטטוס: {ticket.status_name || 'פתוח'}
//         </Typography>

//         {/* כפתור החלפת מצב תצוגה */}
//         <Button
//           onClick={toggleComments}
//           variant="outlined"
//           startIcon={<CommentIcon />}
//           sx={{ mt: 2 }}
//         >
//           {showComments ? "הסתר תגובות" : `תגובות `}
//         </Button>

//         {/* הצגה מותנית של קומפוננטת התגובות */}
//         {showComments && <TicketComments ticketId={ticket.id} />}
//       </CardContent>
//     </Card>
//   );
// };

// export default ShowTicket;


import type { Ticket } from "../../models/Ticket";
import { Card, CardContent, Typography, Button, Box } from '@mui/material';
import CommentIcon from '@mui/icons-material/Comment';
import { useState } from "react";
import { TicketComments } from "./TicketComments";

const ShowTicket = (ticket: Ticket) => {
  const [showComments, setShowComments] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  const toggleComments = () => {
    if (!wasOpened) setWasOpened(true);
    setShowComments(prev => !prev);
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>{ticket.subject}</Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          {ticket.description}
        </Typography>
        
        <Button
          onClick={toggleComments}
          variant="outlined"
          startIcon={<CommentIcon />}
          sx={{ mt: 2 }}
        >
          {showComments ? "הסתר תגובות" : `תגובות `}
        </Button>

        {/* שמירה על הקומפוננטה בזיכרון כדי למנוע טעינות API חוזרות */}
        {wasOpened && (
          <Box sx={{ display: showComments ? 'block' : 'none' }}>
            <TicketComments ticketId={ticket.id} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ShowTicket;