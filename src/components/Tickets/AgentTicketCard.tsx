import { Box, Button, Paper, Stack, Typography } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import type { Ticket } from "../../models/Ticket";
import ShowPriorityTicket from "./ShowPriorityTicket";
import UpdateTicketStatus from "./UpdateTicketStatus";
import { TicketCard } from "./TicketCard";

export function AgentTicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <Paper elevation={3} sx={{ p: 0, position: "relative" }}>
      <Box sx={{ p: 2 }}>
        <TicketCard
          ticket={ticket}
          actions={
            <Stack spacing={1} alignItems="flex-end" sx={{ minWidth: 200 }}>
              <Button
                component={RouterLink}
                to={`/tickets/${ticket.id}`}
                variant="outlined"
                size="small"
              >
                Details
              </Button>
              <ShowPriorityTicket ticket={ticket} />
              <Box
                sx={{
                  mt: 1,
                  width: "100%",
                  display: "flex",
                  flexDirection: "column",
                  alignItems: "flex-end",
                }}
              >
                <Typography variant="caption" display="block" sx={{ mb: 0.5 }}>
                  Update Status:
                </Typography>
                <UpdateTicketStatus ticket={ticket} />
              </Box>
            </Stack>
          }
        />
      </Box>
    </Paper>
  );
}
