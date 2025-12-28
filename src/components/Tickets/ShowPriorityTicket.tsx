import React from 'react';
import { Box, Typography, Paper } from '@mui/material';
import type { Ticket } from '../../models/Ticket';


const ShowPriorityTicket=({ ticket }: { ticket: Ticket }) =>{
  return (
    <Box sx={{ display: 'inline-block' }}>
      <Paper 
        elevation={0} 
        sx={{ 
          px: 1.5, 
          py: 0.5, 
          backgroundColor: '#f5f5f5', // צבע רקע ניטרלי
          border: '1px solid #e0e0e0',
          borderRadius: '4px'
        }}
      >
        <Typography 
          variant="caption" 
          sx={{ 
            fontWeight: 'bold', 
            color: '#616161', // טקסט כהה וברור
            textTransform: 'uppercase',
            letterSpacing: '0.5px'
          }}
        >
          Priority: {ticket.priority_name || 'General'}
        </Typography>
      </Paper>
    </Box>
  );
}
export default ShowPriorityTicket;