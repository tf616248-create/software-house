import { Container, Typography, Box, Button, Divider } from "@mui/material";
import { useNavigate } from "react-router-dom";
import LogOutButton from "../components/Auth/LogOutButton";

const AgentDashboard = () => {
    const navigate = useNavigate();

    return (
        
        <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
            
            {/* שורת כותרת וניתוק */}
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 4 }}>
                <Typography variant="h4" component="h1" sx={{ fontWeight: 'bold' }}>
                    Agent Control Panel
                </Typography>
                <LogOutButton />
            </Box>

            <Divider sx={{ mb: 4 }} />

            <Box sx={{ display: 'flex', justifyContent: 'center', py: 4 }}>
                <Button variant="contained" onClick={() => navigate('/tickets')}>
                    Go to My Tickets
                </Button>
            </Box>
        </Container>
    );
};

export default AgentDashboard;