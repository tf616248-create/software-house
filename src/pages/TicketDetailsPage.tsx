import { useMemo } from "react";
import { useNavigate, useParams } from "react-router-dom";
import {
  Alert,
  Box,
  Button,
  CircularProgress,
  Container,
  Paper,
  Stack,
  Typography,
} from "@mui/material";
import { useQuery } from "@tanstack/react-query";
import { getTicketById } from "../api/service-tickets";
import TicketComments from "../components/Tickets/TicketComments";

const TicketDetailsPage = () => {
  const navigate = useNavigate();
  const { id } = useParams<{ id: string }>();

  const ticketId = useMemo(() => {
    const parsed = Number(id);
    return Number.isFinite(parsed) ? parsed : NaN;
  }, [id]);

  const {
    data: ticket,
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["ticket", ticketId],
    queryFn: () => getTicketById(ticketId),
    enabled: Number.isFinite(ticketId) && ticketId > 0,
  });

  if (!Number.isFinite(ticketId) || ticketId <= 0) {
    return (
      <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
        <Alert severity="error">Invalid ticket id.</Alert>
      </Container>
    );
  }

  return (
    <Container maxWidth="md" sx={{ mt: 4, mb: 4 }}>
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Typography variant="h4" sx={{ fontWeight: "bold" }}>
          Ticket #{ticketId}
        </Typography>
        <Button variant="outlined" onClick={() => navigate(-1)}>
          Back
        </Button>
      </Box>

      {isLoading ? (
        <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
          <CircularProgress />
        </Box>
      ) : isError ? (
        <Alert severity="error">Failed to load ticket.</Alert>
      ) : !ticket ? (
        <Alert severity="warning">Ticket not found.</Alert>
      ) : (
        <Stack spacing={3}>
          <Paper elevation={1} sx={{ p: 2 }}>
            <Typography variant="h6" sx={{ fontWeight: "bold" }}>
              {ticket.subject}
            </Typography>
            <Typography
              variant="body2"
              color="text.secondary"
              sx={{ mt: 1, whiteSpace: "pre-wrap" }}
            >
              {ticket.description}
            </Typography>

            <Box sx={{ mt: 2 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Status: {ticket.status_name ?? "—"}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Priority: {ticket.priority_name ?? "—"}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Assigned to: {ticket.assigned_to ?? "—"}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Created by: {ticket.created_by}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Created: {new Date(ticket.created_at).toLocaleString()}
              </Typography>
              {ticket.updated_at && (
                <Typography
                  variant="caption"
                  color="text.secondary"
                  display="block"
                >
                  Updated: {new Date(ticket.updated_at).toLocaleString()}
                </Typography>
              )}
            </Box>
          </Paper>

          <TicketComments ticketId={ticketId} />
        </Stack>
      )}
    </Container>
  );
};

export default TicketDetailsPage;
