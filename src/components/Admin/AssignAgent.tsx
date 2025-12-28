import * as React from 'react';
import { 
  Box, 
  InputLabel, 
  MenuItem, 
  FormControl, 
  Select, 
  type SelectChangeEvent, 
  CircularProgress 
} from '@mui/material';
import { updateTicket } from '../../api/service-tickets';
import { getUsers } from '../../api/service-users';
import type { Ticket } from '../../models/Ticket';
import type { User } from '../../models/User';
import { useTickets } from '../../context/TicketContext';

export default function AssignAgent({ ticket }: { ticket: Ticket }) {
  const { dispatch } = useTickets();
  const [agents, setAgents] = React.useState<User[]>([]);
  const [assignedTo, setAssignedTo] = React.useState(ticket.assigned_to?.toString() || "");
  const [loading, setLoading] = React.useState(false);

  // טעינת רשימת הסוכנים בטעינת הקומפוננטה
  React.useEffect(() => {
    const loadAgents = async () => {
      try {
        const allUsers = await getUsers();
        // סינון סוכנים בלבד
        const onlyAgents = allUsers.filter(u => u.role === 'agent');
        setAgents(onlyAgents);
      } catch (error) {
        console.error("Error loading agents:", error);
      }
    };
    loadAgents();
  }, []);

  const handleChange = async (event: SelectChangeEvent) => {
    const newAgentId = event.target.value;
    
    // עדכון מקומי מהיר (Optimistic UI)
    setAssignedTo(newAgentId);
    setLoading(true);

    try {
      // שליחה לשרת - שומרים על ערכי הסטטוס והעדיפות המקוריים של הטיקט
      const updated = await updateTicket(
        ticket.id, 
        ticket.status_id, 
        ticket.priority_id, 
        newAgentId ? Number(newAgentId) : null
      );
      if (updated) {
        dispatch({ type: 'UPDATE_TICKET', payload: updated });
      }
    } catch (error) {
      console.error("Failed to update agent:", error);
      // במקרה של שגיאה, מחזירים למצב הקודם
      setAssignedTo(ticket.assigned_to?.toString() || "");
    } finally {
      setLoading(false);
    }
  };

  return (
    <Box sx={{ minWidth: 160, display: 'flex', alignItems: 'center', gap: 1 }}>
      <FormControl fullWidth size="small">
        <InputLabel id={`assign-label-${ticket.id}`}>Agent</InputLabel>
        <Select
          labelId={`assign-label-${ticket.id}`}
          value={assignedTo}
          label="Agent"
          onChange={handleChange}
          disabled={loading}
          sx={{ backgroundColor: 'white' }}
        >
          <MenuItem value="">
            <em>None (Unassigned)</em>
          </MenuItem>
          {agents.map((agent) => (
            <MenuItem key={agent.id} value={agent.id.toString()}>
              {agent.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
      
      {/* אינדיקטור טעינה קטן שמופיע בזמן העדכון מול השרת */}
      {loading && <CircularProgress size={20} />}
    </Box>
  );
}