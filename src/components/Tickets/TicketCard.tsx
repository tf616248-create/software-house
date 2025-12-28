import type { ReactNode } from "react";
import { Box, Paper, Typography } from "@mui/material";
import type { Ticket } from "../../models/Ticket";

interface TicketCardProps {
  ticket: Ticket;
  actions?: ReactNode;
  showMetadata?: boolean;
}

export function TicketCard({
  ticket,
  actions,
  showMetadata = true,
}: TicketCardProps) {
  return (
    <Paper elevation={1} sx={{ p: 2 }}>
      <Box sx={{ display: "flex", justifyContent: "space-between", gap: 2 }}>
        <Box sx={{ flex: 1, minWidth: 0 }}>
          <Typography variant="h6" sx={{ fontWeight: "bold" }} noWrap>
            {ticket.subject}
          </Typography>

          <Typography
            variant="body2"
            color="text.secondary"
            sx={{ mt: 1, whiteSpace: "pre-wrap" }}
          >
            {ticket.description}
          </Typography>

          {showMetadata && (
            <Box sx={{ mt: 1.5 }}>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Ticket ID: #{ticket.id}
              </Typography>
              <Typography
                variant="caption"
                color="text.secondary"
                display="block"
              >
                Created: {new Date(ticket.created_at).toLocaleString()}
              </Typography>
            </Box>
          )}
        </Box>

        {actions && (
          <Box sx={{ display: "flex", alignItems: "flex-start" }}>
            {actions}
          </Box>
        )}
      </Box>
    </Paper>
  );
}

export type { TicketCardProps };
