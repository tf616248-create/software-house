import { Box, Button, Paper, Typography } from '@mui/material';
import { Link as RouterLink } from 'react-router-dom';
import type { Ticket } from '../../models/Ticket';
import AssignAgent from '../Admin/AssignAgent';
import UpdateTicketStatus from './UpdateTicketStatus';
import { TicketCard } from './TicketCard';

export function AdminTicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Paper elevation={1} sx={{ p: 0, borderLeft: '5px solid #1976d2' }}>
      <Box sx={{ p: 2 }}>
        <TicketCard
          ticket={ticket}
          showMetadata={false}
          actions={
            <Box sx={{ display: 'flex', flexDirection: 'column', gap: 1 }}>
              <Button
                component={RouterLink}
                to={`/tickets/${ticket.id}`}
                variant="outlined"
                size="small"
              >
                Details
              </Button>
              <AssignAgent ticket={ticket} />
              <UpdateTicketStatus ticket={ticket} />
            </Box>
          }
        />

        <Box sx={{ mt: 1 }}>
          <Typography variant="caption" color="text.secondary" display="block">
            Ticket #{ticket.id} | Created by User ID: {ticket.created_by}
          </Typography>
          <Typography variant="caption" color="text.secondary" display="block">
            {new Date(ticket.created_at).toLocaleString()}
          </Typography>
        </Box>
      </Box>
    </Paper>
  );
}
