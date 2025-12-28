import { Box, Container, Divider, Typography } from '@mui/material';

export default function Footer() {
  return (
    <Box component="footer" sx={{ mt: 'auto', py: 2 }}>
      <Divider />
      <Container maxWidth="lg" sx={{ py: 2 }}>
        <Typography variant="body2" color="text.secondary" align="center">
          Helpdesk System • {new Date().getFullYear()}
        </Typography>
      </Container>
    </Box>
  );
}
