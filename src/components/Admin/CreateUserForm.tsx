import React, { useState } from "react";
import {
  Box,
  Button,
  FormControl,
  InputLabel,
  MenuItem,
  Paper,
  Select,
  Stack,
  TextField,
  Typography,
} from "@mui/material";

interface CreateUserFormProps {
  onUserCreated: (userData: any) => void;
  isSubmitting?: boolean;
}

const CreateUserForm: React.FC<CreateUserFormProps> = ({
  onUserCreated,
  isSubmitting = false,
}) => {
  const [formData, setFormData] = useState({
    name: "",
    email: "",
    password: "",
    role: "agent",
  });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onUserCreated(formData);
    setFormData({ name: "", email: "", password: "", role: "agent" });
  };

  return (
    <Paper variant="outlined" sx={{ p: 3, borderRadius: 2 }}>
      <Box component="form" onSubmit={handleSubmit}>
        <Stack spacing={2}>
          <Typography variant="h6" sx={{ fontWeight: 700 }}>
            הוספת משתמש חדש
          </Typography>

          <TextField
            label="שם מלא"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            required
            fullWidth
            disabled={isSubmitting}
          />

          <TextField
            label="אימייל"
            type="email"
            value={formData.email}
            onChange={(e) =>
              setFormData({ ...formData, email: e.target.value })
            }
            required
            fullWidth
            disabled={isSubmitting}
          />

          <TextField
            label="סיסמה"
            type="password"
            value={formData.password}
            onChange={(e) =>
              setFormData({ ...formData, password: e.target.value })
            }
            required
            fullWidth
            disabled={isSubmitting}
          />

          <FormControl fullWidth disabled={isSubmitting}>
            <InputLabel id="create-user-role-label">תפקיד</InputLabel>
            <Select
              labelId="create-user-role-label"
              label="תפקיד"
              value={formData.role}
              onChange={(e) =>
                setFormData({ ...formData, role: e.target.value })
              }
            >
              <MenuItem value="agent">סוכן (agent)</MenuItem>
              <MenuItem value="admin">מנהל (admin)</MenuItem>
              <MenuItem value="customer">לקוח (customer)</MenuItem>
            </Select>
          </FormControl>

          <Button
            type="submit"
            variant="contained"
            fullWidth
            disabled={isSubmitting}
          >
            צור משתמש
          </Button>
        </Stack>
      </Box>
    </Paper>
  );
};

export default CreateUserForm;
