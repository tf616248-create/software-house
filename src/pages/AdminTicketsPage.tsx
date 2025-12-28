import { useEffect, useMemo, useState } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Stack,
  TextField,
  Typography,
} from "@mui/material";
import { getTickets } from "../api/service-tickets";
import { AdminTicketCard } from "../components/Tickets/AdminTicketCard";
import { useTickets } from "../context/TicketContext";
import AdminHeader from "../components/Admin/AdminHeader";

export function AdminTicketsPage() {
  const { state, dispatch } = useTickets();
  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);
  const [search, setSearch] = useState<string>("");

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getTickets();
        const sorted = [...data].sort((a, b) => b.id - a.id);
        if (mounted) dispatch({ type: "SET_TICKETS", payload: sorted });
      } catch (e) {
        if (mounted) setError("Failed to load tickets.");
      } finally {
        if (mounted) setLoading(false);
      }
    };

    load();

    return () => {
      mounted = false;
    };
  }, [dispatch]);

  const filtered = useMemo(() => {
    const q = search.trim().toLowerCase();
    if (!q) return state.tickets;
    return state.tickets.filter((t) => {
      const subject = (t.subject ?? "").toLowerCase();
      const desc = (t.description ?? "").toLowerCase();
      return subject.includes(q) || desc.includes(q);
    });
  }, [state.tickets, search]);

  return (
    <>
      <AdminHeader />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
          All Tickets (Admin View)
        </Typography>

        <TextField
          fullWidth
          label="Search"
          placeholder="Search by subject or description"
          value={search}
          onChange={(e) => setSearch(e.target.value)}
          sx={{ mb: 3 }}
        />

        {loading ? (
          <Box sx={{ display: "flex", justifyContent: "center", py: 10 }}>
            <CircularProgress />
          </Box>
        ) : error ? (
          <Alert severity="error">{error}</Alert>
        ) : filtered.length > 0 ? (
          <Stack spacing={2}>
            {filtered.map((t) => (
              <AdminTicketCard key={t.id} ticket={t} />
            ))}
          </Stack>
        ) : (
          <Typography
            sx={{ textAlign: "center", color: "text.secondary", py: 4 }}
          >
            No tickets found in the system.
          </Typography>
        )}
      </Container>
    </>
  );
}
