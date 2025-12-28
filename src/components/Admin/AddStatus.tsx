import React, { useState } from 'react';
import { 
  Box, 
  TextField, 
  Button, 
  Typography, 
  Paper, 
  Alert, 
  Stack 
} from '@mui/material';
import { postStatus } from '../../api/service-statuses';

interface AddStatusProps {
  onSuccess?: () => void;
}

export default function AddStatus({ onSuccess }: AddStatusProps) {
  const [name, setName] = useState('');
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{ type: 'success' | 'error', text: string } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      // חובה להשתמש ב-await כדי שה-catch יתפוס שגיאות באמת
      const result = await postStatus(name); 
      
      if (result) {
        setMessage({ type: 'success', text: 'Status added successfully!' });
        setName('');
        if (onSuccess) onSuccess();

        // מנגנון העלמת הודעה: ההודעה תיעלם אחרי 4 שניות
        setTimeout(() => {
          setMessage(null);
        }, 4000);
      } else {
        throw new Error("Failed to create status");
      }
    } catch (error) {
      setMessage({ type: 'error', text: 'Failed to add status.' });
      
      // גם הודעת שגיאה כדאי להעלים אחרי זמן מה כדי לא לחסום את הממשק
      setTimeout(() => {
        setMessage(null);
      }, 5000);
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom sx={{ fontWeight: 'medium' }}>
        Add New Status
      </Typography>
      
      <Box component="form" onSubmit={handleSubmit} noValidate>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <TextField
            label="Status Name"
            variant="outlined"
            size="small"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
            disabled={loading}
          />
          <Button 
            type="submit" 
            variant="contained" 
            disabled={loading || !name.trim()}
            sx={{ height: '40px', minWidth: '80px' }}
          >
            Add
          </Button>
        </Stack>

        {/* הצגה מותנית של ההודעה */}
        {message && (
          <Alert 
            severity={message.type} 
            sx={{ mt: 2 }}
            onClose={() => setMessage(null)} // מאפשר למשתמש לסגור גם ידנית ב-X
          >
            {message.text}
          </Alert>
        )}
      </Box>
    </Paper>
  );
}