import {
  AppBar,
  Box,
  Button,
  Container,
  Toolbar,
  Typography,
} from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import LogOutButton from "../Auth/LogOutButton";

export default function AdminHeader() {
  return (
    <AppBar
      position="sticky"
      color="transparent"
      elevation={0}
      sx={{
        top: 0,
        zIndex: (t) => t.zIndex.drawer + 1,
        bgcolor: "background.paper",
        borderBottom: 1,
        borderColor: "divider",
      }}
    >
      <Toolbar disableGutters sx={{ minHeight: 64 }}>
        <Container
          maxWidth="lg"
          sx={{
            display: "flex",
            alignItems: "center",
            justifyContent: "space-between",
            gap: 2,
            py: 1.25,
          }}
        >
          <Box sx={{ display: "flex", alignItems: "center", gap: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: 700 }}>
              Admin
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Button
                component={RouterLink}
                to="/tickets"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                Tickets
              </Button>
              <Button
                component={RouterLink}
                to="/admin"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                Management
              </Button>
              <Button
                component={RouterLink}
                to="/admin/users"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                Users
              </Button>
            </Box>
          </Box>

          <LogOutButton />
        </Container>
      </Toolbar>
    </AppBar>
  );
}
