import { Box, Button, Container, Divider, Typography } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogOutButton from "../components/Auth/LogOutButton";
import { useAuth } from "../context/auth-context";
import CustomerHeader from "../components/Customer/CustomerHeader";

const CustomerDashboard = () => {
    const { user } = useAuth();
    const navigate = useNavigate();

    return (
        <>
        <CustomerHeader />
        <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 3 }}>
                <Typography variant="h4" sx={{ fontWeight: 'bold' }}>
                    Customer Support Portal
                </Typography>
               
            </Box>

            <Typography variant="subtitle1" sx={{ mb: 4 }}>
                Logged in as: <strong>{user?.name}</strong>
            </Typography>

            <Divider sx={{ mb: 4 }} />

            <Box sx={{ display: 'flex', gap: 2 }}>
                <Button variant="contained" onClick={() => navigate('/tickets')}>
                    My Tickets
                </Button>
                <Button variant="outlined" onClick={() => navigate('/tickets/new')}>
                    Create New Ticket
                </Button>
            </Box>
        </Container>
        </>
    );
};

export default CustomerDashboard;