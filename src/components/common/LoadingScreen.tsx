import { Box, CircularProgress, Typography } from "@mui/material";

type LoadingScreenProps = {
  message?: string;
  minHeight?: string | number;
};

export default function LoadingScreen({
  message = "Loading...",
  minHeight = "60vh",
}: LoadingScreenProps) {
  return (
    <Box
      sx={{
        minHeight,
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
        justifyContent: "center",
        gap: 2,
        color: "text.secondary",
      }}
    >
      <CircularProgress />
      <Typography variant="body2">{message}</Typography>
    </Box>
  );
}
