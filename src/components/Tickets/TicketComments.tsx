import { useEffect, useState, type ChangeEvent } from "react";
import {
  Alert,
  Box,
  CircularProgress,
  IconButton,
  TextField,
  Tooltip,
  Typography,
} from "@mui/material";
import RefreshIcon from "@mui/icons-material/Refresh";
import SendIcon from "@mui/icons-material/Send";
import { useMutation, useQuery, useQueryClient } from "@tanstack/react-query";
import { addComment, getCommentsByTicketId } from "../../api/service-comments";
import type { MyComment } from "../../models/MyComment";

export const TicketComments = ({ ticketId }: { ticketId: number }) => {
  const [newComment, setNewComment] = useState("");
  const [submitError, setSubmitError] = useState<string | null>(null);
  const [submitSuccess, setSubmitSuccess] = useState<string | null>(null);
  const queryClient = useQueryClient();

  const {
    data: comments = [],
    isLoading,
    isError,
    refetch,
    isFetching,
  } = useQuery({
    queryKey: ["comments", ticketId],
    queryFn: () => getCommentsByTicketId(ticketId),
    staleTime: 1000 * 60 * 60,
    select: (data: MyComment[]) =>
      [...data].sort(
        (a, b) =>
          new Date(b.created_at).getTime() - new Date(a.created_at).getTime(),
      ),
  });

  const mutation = useMutation({
    mutationFn: (text: string) => addComment(ticketId, text),
    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["comments", ticketId] });
      setNewComment("");
      setSubmitError(null);
      setSubmitSuccess("Comment sent successfully.");
    },
    onError: () => {
      setSubmitSuccess(null);
      setSubmitError("Failed to send comment.");
    },
  });

  useEffect(() => {
    if (!submitSuccess) return;
    const t = setTimeout(() => setSubmitSuccess(null), 3000);
    return () => clearTimeout(t);
  }, [submitSuccess]);

  const handleSend = () => {
    if (!newComment.trim()) return;
    setSubmitError(null);
    mutation.mutate(newComment);
  };

  return (
    <Box
      sx={{
        mt: 2,
        p: 2,
        bgcolor: "#f9f9f9",
        borderRadius: 2,
        border: "1px solid #eee",
      }}
    >
      <Box
        sx={{
          display: "flex",
          justifyContent: "space-between",
          alignItems: "center",
          mb: 2,
        }}
      >
        <Box sx={{ display: "flex", alignItems: "center", gap: 1 }}>
          <Typography variant="subtitle1" fontWeight="bold">
            תגובות
          </Typography>
          {isFetching && <CircularProgress size={14} />}
        </Box>

        <Tooltip title="רענן ידנית">
          <span>
            <IconButton
              onClick={() => refetch()}
              size="small"
              disabled={isLoading}
            >
              <RefreshIcon fontSize="small" />
            </IconButton>
          </span>
        </Tooltip>
      </Box>

      <Box sx={{ display: "flex", gap: 1, mb: 3 }}>
        <TextField
          fullWidth
          size="small"
          placeholder="כתוב תגובה..."
          value={newComment}
          onChange={(e: ChangeEvent<HTMLInputElement>) =>
            setNewComment(e.target.value)
          }
          disabled={mutation.isPending}
          sx={{ bgcolor: "white" }}
        />
        <IconButton
          onClick={handleSend}
          disabled={mutation.isPending || !newComment.trim()}
          color="primary"
        >
          {mutation.isPending ? <CircularProgress size={24} /> : <SendIcon />}
        </IconButton>
      </Box>

      {submitError && (
        <Alert
          severity="error"
          sx={{ mb: 2 }}
          onClose={() => setSubmitError(null)}
        >
          {submitError}
        </Alert>
      )}
      {submitSuccess && (
        <Alert
          severity="success"
          sx={{ mb: 2 }}
          onClose={() => setSubmitSuccess(null)}
        >
          {submitSuccess}
        </Alert>
      )}

      {isError && (
        <Alert severity="error" sx={{ mb: 2 }}>
          Failed to load comments.
        </Alert>
      )}

      {isLoading ? (
        <Box sx={{ textAlign: "center", p: 2 }}>
          <CircularProgress size={24} />
        </Box>
      ) : (
        <Box sx={{ display: "flex", flexDirection: "column", gap: 2 }}>
          {comments.map((comment: MyComment) => (
            <Box
              key={comment.id}
              sx={{
                p: 1.5,
                bgcolor: "white",
                borderRadius: 1,
                boxShadow: "0 1px 2px rgba(0,0,0,0.1)",
              }}
            >
              <Box
                sx={{
                  display: "flex",
                  justifyContent: "space-between",
                  mb: 0.5,
                }}
              >
                <Typography variant="caption" fontWeight="bold" color="primary">
                  {comment.author_name}
                </Typography>
                <Typography variant="caption" color="text.secondary">
                  {new Date(comment.created_at).toLocaleString("he-IL")}
                </Typography>
              </Box>
              <Typography variant="body2">{comment.content}</Typography>
            </Box>
          ))}
          {comments.length === 0 && (
            <Typography variant="caption">אין תגובות להצגה</Typography>
          )}
        </Box>
      )}
    </Box>
  );
};

export default TicketComments;
