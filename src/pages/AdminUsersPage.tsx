import React from "react";
import { useQuery, useMutation, useQueryClient } from "@tanstack/react-query";
import UserList from "../components/Admin/UserList";
import CreateUserForm from "../components/Admin/CreateUserForm";
import { getUsers, createUser } from "../api/service-users";
import {
  Alert,
  Box,
  CircularProgress,
  Container,
  Grid,
  Snackbar,
  Typography,
} from "@mui/material";
import AdminHeader from "../components/Admin/AdminHeader";

const AdminUsersPage: React.FC = () => {
  const queryClient = useQueryClient();

  const [snackbar, setSnackbar] = React.useState<{
    open: boolean;
    message: string;
    severity: "success" | "error";
  }>({ open: false, message: "", severity: "success" });

  const {
    data: users = [],
    isLoading,
    isError,
  } = useQuery({
    queryKey: ["users"],
    queryFn: getUsers,
  });

  const mutation = useMutation({
    mutationFn: (newUser: any) =>
      createUser(newUser.name, newUser.email, newUser.password, newUser.role),

    onSuccess: () => {
      queryClient.invalidateQueries({ queryKey: ["users"] });
      setSnackbar({
        open: true,
        message: "User created successfully!",
        severity: "success",
      });
    },
    onError: () => {
      setSnackbar({
        open: true,
        message: "Error creating user",
        severity: "error",
      });
    },
  });

  const handleCreateUser = (newUser: any) => {
    mutation.mutate(newUser);
  };

  if (isLoading)
    return (
      <Box sx={{ display: "flex", justifyContent: "center", mt: 5 }}>
        <CircularProgress />
      </Box>
    );

  if (isError) return <div>Error loading users</div>;

  return (
    <>
      <AdminHeader />
      <Container maxWidth="lg" sx={{ mt: 4, mb: 4 }}>
        <Typography variant="h4" sx={{ fontWeight: 700, mb: 3 }}>
          User Management
        </Typography>

        <Grid container spacing={3} alignItems="flex-start">
          <Grid size={{ xs: 12, md: 4 }}>
            <CreateUserForm
              onUserCreated={handleCreateUser}
              isSubmitting={mutation.isPending}
            />
          </Grid>

          <Grid size={{ xs: 12, md: 8 }}>
            <UserList users={users} />
          </Grid>
        </Grid>
      </Container>

      <Snackbar
        open={snackbar.open}
        autoHideDuration={3500}
        onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
        anchorOrigin={{ vertical: "bottom", horizontal: "center" }}
      >
        <Alert
          onClose={() => setSnackbar((s) => ({ ...s, open: false }))}
          severity={snackbar.severity}
          variant="filled"
          sx={{ width: "100%" }}
        >
          {snackbar.message}
        </Alert>
      </Snackbar>
    </>
  );
};

export default AdminUsersPage;
