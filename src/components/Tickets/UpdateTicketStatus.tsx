import * as React from "react";
import Box from "@mui/material/Box";
import InputLabel from "@mui/material/InputLabel";
import MenuItem from "@mui/material/MenuItem";
import FormControl from "@mui/material/FormControl";
import Select, { type SelectChangeEvent } from "@mui/material/Select";
import { updateTicket } from "../../api/service-tickets";
import type { Ticket } from "../../models/Ticket";
import type { Status } from "../../models/Status";
import { getStatuses } from "../../api/service-statuses";
import { useTickets } from "../../context/TicketContext";

export default function UpdateTicketStatus({ ticket }: { ticket: Ticket }) {
  const { dispatch } = useTickets();

  const [listofStatuses, setListofStatuses] = React.useState<Status[]>([]);

  const [currentStatusId, setCurrentStatusId] = React.useState<string>("");

  React.useEffect(() => {
    const loadStatuses = async () => {
      const data = await getStatuses();
      setListofStatuses(data);

      const ticketStatusId = ticket.status_id?.toString() || "";
      const exists =
        ticketStatusId && data.some((s) => s.id?.toString() === ticketStatusId);
      setCurrentStatusId(exists ? ticketStatusId : "");
    };
    loadStatuses();
  }, [ticket.status_id]);

  const handleChange = async (event: SelectChangeEvent) => {
    const newStatusId = event.target.value;
    setCurrentStatusId(newStatusId);

    if (!newStatusId) return;

    try {
      const updated = await updateTicket(
        ticket.id,
        Number(newStatusId),
        ticket.priority_id,
        ticket.assigned_to,
      );
      if (updated) {
        dispatch({ type: "UPDATE_TICKET", payload: updated });
      }
    } catch (error) {
      console.error("Failed to update status", error);
    }
  };

  return (
    <Box sx={{ minWidth: 120 }}>
      <FormControl fullWidth>
        <InputLabel id="status-select-label">Status</InputLabel>
        <Select
          labelId="status-select-label"
          id="status-select"
          value={currentStatusId}
          label="Status"
          onChange={handleChange}
        >
          <MenuItem value="">
            <em>None</em>
          </MenuItem>
          {listofStatuses.map((s) => (
            <MenuItem key={s.id} value={s.id.toString()}>
              {s.name}
            </MenuItem>
          ))}
        </Select>
      </FormControl>
    </Box>
  );
}
