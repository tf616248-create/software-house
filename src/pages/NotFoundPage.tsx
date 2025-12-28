import React from 'react';
import { Box, Typography, Button, Container, Paper } from '@mui/material';
import { useNavigate } from 'react-router-dom';
import ErrorOutlineIcon from '@mui/icons-material/ErrorOutline';

const NotFound = () => {
  const navigate = useNavigate();

  return (
    <Container maxWidth="md">
      <Box
        sx={{
          display: 'flex',
          flexDirection: 'column',
          alignItems: 'center',
          justifyContent: 'center',
          minHeight: '80vh',
          textAlign: 'center',
        }}
      >
        <Paper
          elevation={0}
          sx={{
            p: 5,
            backgroundColor: 'transparent',
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
          }}
        >
          {/* אייקון שגיאה גדול */}
          <ErrorOutlineIcon 
            sx={{ fontSize: 120, color: 'primary.main', mb: 2, opacity: 0.8 }} 
          />
          
          <Typography variant="h1" sx={{ fontWeight: 'bold', color: 'text.primary', mb: 1 }}>
            404
          </Typography>
          
          <Typography variant="h4" sx={{ mb: 3, color: 'text.secondary' }}>
            Oops! Page Not Found
          </Typography>
          
          <Typography variant="body1" sx={{ mb: 4, maxWidth: '500px', color: 'text.secondary' }}>
            The page you are looking for might have been removed, had its name changed, 
            or is temporarily unavailable.
          </Typography>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button
              variant="contained"
              size="large"
              onClick={() => navigate('/')}
              sx={{ px: 4, py: 1.5, fontWeight: 'bold' }}
            >
              Go to Homepage
            </Button>
            
            <Button
              variant="outlined"
              size="large"
              onClick={() => navigate(-1)} // חזרה לדף הקודם
              sx={{ px: 4, py: 1.5, fontWeight: 'bold' }}
            >
              Go Back
            </Button>
          </Box>
        </Paper>
      </Box>
    </Container>
  );
};

export default NotFound;