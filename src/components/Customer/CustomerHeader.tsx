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

export default function CustomerHeader() {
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
              Customer
            </Typography>

            <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
              <Button
                component={RouterLink}
                to="/customer"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                Portal
              </Button>
              <Button
                component={RouterLink}
                to="/tickets"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                My Tickets
              </Button>
              <Button
                component={RouterLink}
                to="/tickets/new"
                variant="text"
                sx={{ textTransform: "none" }}
              >
                Create Ticket
              </Button>
            </Box>
          </Box>

          <LogOutButton />
        </Container>
      </Toolbar>
    </AppBar>
  );
}
