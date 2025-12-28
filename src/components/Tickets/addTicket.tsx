import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Paper, 
  Alert,
  CircularProgress 
} from '@mui/material';
import { createTicket } from '../../api/service-tickets';
import { useAuth } from '../../context/auth-context';
import { useTickets } from '../../context/TicketContext';
import CustomerHeader from '../Customer/CustomerHeader';

interface AddTicketProps {
  onTicketAdded?: () => void; // פונקציה שתופעל לאחר הוספה מוצלחת
}

export default function AddTicket({ onTicketAdded: _onTicketAdded }: AddTicketProps) {
  const { user } = useAuth();
  const { dispatch } = useTickets();

  // Form State
  const [subject, setSubject] = useState('');
  const [description, setDescription] = useState('');
  
  // UI State
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [success, setSuccess] = useState(false);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    
    if (!user) {
      setError("You must be logged in to create a ticket.");
      return;
    }

    setLoading(true);
    setError(null);
    setSuccess(false);

    try {
      // שליחה לשרת עם ה-ID של המשתמש מה-AuthContext
      const result = await createTicket(subject, description, user.id);
      
      if (result) {
        dispatch({ type: 'ADD_TICKET', payload: result });
        setSuccess(true);
        setSubject('');
        setDescription('');

        // העלמת הודעת ההצלחה אחרי 3 שניות
        setTimeout(() => setSuccess(false), 3000);
      } else {
        setError("Failed to create ticket. Please try again.");
      }
    } catch (err) {
      setError("An error occurred while connecting to the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <>
      <CustomerHeader />
      <Paper elevation={3} sx={{ p: 4, maxWidth: 600, mx: 'auto', mt: 4 }}>
        <Typography variant="h5" gutterBottom sx={{ fontWeight: 'bold', mb: 3 }}>
          Create New Support Ticket
        </Typography>

        <Box component="form" onSubmit={handleSubmit} noValidate>
          <TextField
            margin="normal"
            required
            fullWidth
            label="Subject"
            placeholder="Briefly describe the issue"
            value={subject}
            onChange={(e) => setSubject(e.target.value)}
            disabled={loading}
            autoFocus
          />

          <TextField
            margin="normal"
            required
            fullWidth
            multiline
            rows={5}
            label="Description"
            placeholder="Provide detailed information about your request"
            value={description}
            onChange={(e) => setDescription(e.target.value)}
            disabled={loading}
          />

          {error && (
            <Alert severity="error" sx={{ mt: 2 }}>
              {error}
            </Alert>
          )}

          {success && (
            <Alert severity="success" sx={{ mt: 2 }}>
              Ticket created successfully! The dashboard is updating...
            </Alert>
          )}

          <Button
            type="submit"
            fullWidth
            variant="contained"
            size="large"
            sx={{ mt: 3, py: 1.5, fontWeight: 'bold' }}
            disabled={loading || !subject.trim() || !description.trim()}
          >
            {loading ? <CircularProgress size={24} color="inherit" /> : 'Submit Ticket'}
          </Button>
        </Box>
      </Paper>
    </>
  );
}