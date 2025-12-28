import React, { useState } from "react";
import {
  Box,
  TextField,
  Button,
  Typography,
  Paper,
  Alert,
  Stack,
} from "@mui/material";
import axios from "axios";
import { BASE_URL } from "../../config/api";

interface AddPriorityProps {
  onSuccess?: () => void;
}

export default function AddPriority({ onSuccess }: AddPriorityProps) {
  const [name, setName] = useState("");
  const [loading, setLoading] = useState(false);
  const [message, setMessage] = useState<{
    type: "success" | "error";
    text: string;
  } | null>(null);

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    setMessage(null);

    try {
      await axios.post(
        `${BASE_URL}/priorities`,
        { name },
        {
          headers: { Authorization: `Bearer ${localStorage.getItem("token")}` },
        },
      );
      setMessage({
        type: "success",
        text: "Priority level added successfully!",
      });
      setName("");
      if (onSuccess) onSuccess();
    } catch (error) {
      setMessage({ type: "error", text: "Failed to add priority." });
    } finally {
      setLoading(false);
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3, mb: 3 }}>
      <Typography variant="h6" gutterBottom>
        Add New Priority Level
      </Typography>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack direction="row" spacing={2} alignItems="flex-start">
          <TextField
            label="Priority Name"
            variant="outlined"
            size="small"
            fullWidth
            value={name}
            onChange={(e) => setName(e.target.value)}
            required
          />
          <Button
            type="submit"
            variant="contained"
            color="secondary"
            disabled={loading || !name.trim()}
            sx={{ height: "40px" }}
          >
            Add
          </Button>
        </Stack>
        {message && (
          <Alert severity={message.type} sx={{ mt: 2 }}>
            {message.text}
          </Alert>
        )}
      </Box>
    </Paper>
  );
}
