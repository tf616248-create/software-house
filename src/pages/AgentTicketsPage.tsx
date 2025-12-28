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
import { useAuth } from "../context/auth-context";
import { AgentTicketCard } from "../components/Tickets/AgentTicketCard";
import { useTickets } from "../context/TicketContext";

export function AgentTicketsPage() {
  const { user } = useAuth();
  const { state, dispatch } = useTickets();

  const [search, setSearch] = useState<string>("");

  const [loading, setLoading] = useState<boolean>(true);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    let mounted = true;

    const load = async () => {
      setLoading(true);
      setError(null);
      try {
        const data = await getTickets();
        if (mounted) dispatch({ type: "SET_TICKETS", payload: data });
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
    if (!user?.id) return [];
    const mine = [...state.tickets]
      .filter((t) => t.assigned_to === user.id)
      .sort((a, b) => b.id - a.id);

    const q = search.trim().toLowerCase();
    if (!q) return mine;
    return mine.filter((t) => {
      const subject = (t.subject ?? "").toLowerCase();
      const desc = (t.description ?? "").toLowerCase();
      return subject.includes(q) || desc.includes(q);
    });
  }, [state.tickets, user?.id, search]);

  return (
    <>
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: "bold", mb: 3 }}>
          My Tickets (Agent View)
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
          <Stack spacing={3}>
            {filtered.map((t) => (
              <AgentTicketCard key={t.id} ticket={t} />
            ))}
          </Stack>
        ) : (
          <Typography
            sx={{ textAlign: "center", color: "text.secondary", py: 4 }}
          >
            No assigned tickets.
          </Typography>
        )}
      </Container>
    </>
  );
}
