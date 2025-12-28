import AddStatus from "../components/Admin/AddStatus";
import AddPriority from "../components/Admin/AddPriority";
import { Box, Container, Typography } from "@mui/material";
// דורש התקנה של @mui/icons-material
import AdminHeader from '../components/Admin/AdminHeader';

const AdminDashboard = () => {
  return (
    <>
    <AdminHeader />
    <Container>

      <Typography variant="h4" sx={{ my: 4 }}>Admin Management</Typography>
       <Box
         sx={{
           mt: 2,
           display: 'grid',
           gridTemplateColumns: { xs: '1fr', md: '1fr 1fr' },
           gap: 4,
         }}
       >
         <AddStatus onSuccess={() => console.log("Status List Updated")} />
         <AddPriority onSuccess={() => console.log("Priority List Updated")} />
       </Box>
     </Container>
     </>
   );
 };
 export default AdminDashboard;