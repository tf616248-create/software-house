import type { Ticket } from "../../models/Ticket";
import { Card, CardContent, Typography, Button, Box } from "@mui/material";
import CommentIcon from "@mui/icons-material/Comment";
import { useState } from "react";
import { TicketComments } from "./TicketComments";

const ShowTicket = (ticket: Ticket) => {
  const [showComments, setShowComments] = useState(false);
  const [wasOpened, setWasOpened] = useState(false);

  const toggleComments = () => {
    if (!wasOpened) setWasOpened(true);
    setShowComments((prev) => !prev);
  };

  return (
    <Card sx={{ borderRadius: 3, boxShadow: 3, mb: 2 }}>
      <CardContent>
        <Typography variant="h6" gutterBottom>
          {ticket.subject}
        </Typography>
        <Typography variant="body2" color="text.secondary" paragraph>
          {ticket.description}
        </Typography>

        <Button
          onClick={toggleComments}
          variant="outlined"
          startIcon={<CommentIcon />}
          sx={{ mt: 2 }}
        >
          {showComments ? "הסתר תגובות" : `תגובות `}
        </Button>

        {}
        {wasOpened && (
          <Box sx={{ display: showComments ? "block" : "none" }}>
            <TicketComments ticketId={ticket.id} />
          </Box>
        )}
      </CardContent>
    </Card>
  );
};

export default ShowTicket;
