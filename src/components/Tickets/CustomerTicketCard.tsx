import type { Ticket } from "../../models/Ticket";
import { Button } from "@mui/material";
import { Link as RouterLink } from "react-router-dom";
import { TicketCard } from "./TicketCard";

export function CustomerTicketCard({ ticket }: { ticket: Ticket }) {
  return (
    <TicketCard
      ticket={ticket}
      showMetadata
      actions={
        <Button
          component={RouterLink}
          to={`/tickets/${ticket.id}`}
          variant="outlined"
          size="small"
        >
          Details
        </Button>
      }
    />
  );
}
