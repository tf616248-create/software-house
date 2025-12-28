// import * as React from 'react';
// import Box from '@mui/material/Box';
// import InputLabel from '@mui/material/InputLabel';
// import MenuItem from '@mui/material/MenuItem';
// import FormControl from '@mui/material/FormControl';
// import Select, {type  SelectChangeEvent } from '@mui/material/Select';
// import { updateTicket } from '../../api/service-tickets';
// import type { Ticket } from '../../models/Ticket';
// import type { Status } from '../../models/Status';
// import { getStatuses } from '../../api/service-statuses';

// export default function updateTicketStatus(ticket:Ticket) {
// let listofStatuses:Status[];
//     React.useEffect(() => {
//         const loadStatuses = async () => {
//           const listofStatuses = await getStatuses();        
//         };
//            loadStatuses();
//       }, []);
    
// const [status, setStatus] = React.useState(ticket.status_id?.toString());
//   const handleChange = (event: SelectChangeEvent) => {
//     updateTicket(ticket.id,ticket.status_id,ticket.priority_id,ticket.assigned_to);
//   };

//   return (
//     <Box sx={{ minWidth: 120 }}>
//       <FormControl fullWidth>
//         <InputLabel id="status-select-label">Age</InputLabel>
//         <Select
//           labelId="status-select-label"
//           id="status-select"
//           value={status}
//           label="Age"
//           onChange={handleChange}
//         >
//             {/* listofStatuses.map((status:Status)=>(
//             <MenuItem value={status.id}>{status.name}</MenuItem>
//             )) */}

// {listofStatuses.map((status) => (
//   <MenuItem key={status.id} value={status.id ?? ""}>
//     {status.name}
//   </MenuItem>
// ))}
//           <MenuItem value={10}>Ten</MenuItem>
         
//         </Select>
//       </FormControl>
//     </Box>
//   );
// }
import * as React from 'react';
import Box from '@mui/material/Box';
import InputLabel from '@mui/material/InputLabel';
import MenuItem from '@mui/material/MenuItem';
import FormControl from '@mui/material/FormControl';
import Select, { type SelectChangeEvent } from '@mui/material/Select';
import { updateTicket } from '../../api/service-tickets';
import type { Ticket } from '../../models/Ticket';
import type { Status } from '../../models/Status';
import { getStatuses } from '../../api/service-statuses';
import { useTickets } from '../../context/TicketContext';

export default function UpdateTicketStatus({ ticket }: { ticket: Ticket }) {
  const { dispatch } = useTickets();
  // 1. הגדרת State עבור רשימת הסטטוסים
  const [listofStatuses, setListofStatuses] = React.useState<Status[]>([]);
  // 2. הגדרת State עבור הסטטוס הנבחר
  const [currentStatusId, setCurrentStatusId] = React.useState<string>("");

  React.useEffect(() => {
    const loadStatuses = async () => {
      const data = await getStatuses();
      setListofStatuses(data); // עדכון ה-State בנתונים שהגיעו

      const ticketStatusId = ticket.status_id?.toString() || '';
      const exists = ticketStatusId && data.some((s) => s.id?.toString() === ticketStatusId);
      setCurrentStatusId(exists ? ticketStatusId : '');
    };
    loadStatuses();
  }, [ticket.status_id]);

  const handleChange = async (event: SelectChangeEvent) => {
    const newStatusId = event.target.value;
    setCurrentStatusId(newStatusId); // עדכון ויזואלי מיידי

    if (!newStatusId) return;

    // שליחה לשרת (המרת הסטטוס בחזרה למספר אם ה-API דורש זאת)
    try {
      const updated = await updateTicket(ticket.id, Number(newStatusId), ticket.priority_id, ticket.assigned_to);
      if (updated) {
        dispatch({ type: 'UPDATE_TICKET', payload: updated });
      }
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="status-select-label">Status</InputLabel>
        <Select
          labelId="status-select-label"
          id="status-select"
          value={currentStatusId}
          label="Status"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {listofStatuses.map((s) => (
            <MenuItem key={s.id} value={s.id.toString()}>
              {s.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}