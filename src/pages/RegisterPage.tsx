import { useState } from "react";
import { useNavigate } from "react-router-dom";
import { useForm, Controller, type SubmitHandler } from "react-hook-form";
import { TextField, Button, Container, Typography, Paper, Box } from "@mui/material";
import { type RegisterRequest } from "../models/Auth";
import { postRegister } from "../api/service-authentication";

const RegisterPage = () => {
  const navigate = useNavigate();
  const [submitError, setSubmitError] = useState<string | null>(null);

  const {
    control,
    handleSubmit,
    formState: { errors, isSubmitting },
  } = useForm<RegisterRequest>({
    defaultValues: {
      name: "",
      password: "",
      email: "",
    },
  });

  const onSubmit: SubmitHandler<RegisterRequest> = async (data) => {
    setSubmitError(null);

    try {
      // שליחת הנתונים לשרת
      await postRegister(data.name, data.email, data.password);
      
      // מעבר מיידי לדף ההתחברות לאחר הצלחה
      // replace: true מונע מהמשתמש לחזור אחורה לדף ההרשמה עם כפתור ה"חזור"
      navigate("/login", { replace: true });
    } catch (error) {
      setSubmitError("ההרשמה נכשלה. נא לנסות שוב.");
    }
  };

  return (
    <Container component="main" maxWidth="xs">
      <Paper elevation={3} sx={{ p: 4, mt: 8 }}>
        <Typography component="h1" variant="h5" align="center" gutterBottom>
          הרשמה למערכת
        </Typography>

        <Box component="form" onSubmit={handleSubmit(onSubmit)} noValidate sx={{ mt: 1 }}>
          {/* שם מלא */}
          <Controller
            name="name"
            control={control}
            rules={{ required: "שם הוא שדה חובה" }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                margin="normal"
                label="שם מלא"
                error={!!errors.name}
                helperText={errors.name?.message}
              />
            )}
          />

          {/* אימייל */}
          <Controller
            name="email"
            control={control}
            rules={{
              required: "אימייל הוא שדה חובה",
              pattern: { value: /^\S+@\S+$/i, message: "כתובת אימייל לא תקינה" }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                fullWidth
                margin="normal"
                label="אימייל"
                error={!!errors.email}
                helperText={errors.email?.message}
              />
            )}
          />

          {/* סיסמה */}
          <Controller
            name="password"
            control={control}
            rules={{
              required: "סיסמה היא שדה חובה",
              minLength: { value: 6, message: "מינימום 6 תווים" }
            }}
            render={({ field }) => (
              <TextField
                {...field}
                type="password"
                fullWidth
                margin="normal"
                label="סיסמה"
                error={!!errors.password}
                helperText={errors.password?.message}
              />
            )}
          />

          <Button
            type="submit"
            fullWidth
            variant="contained"
            color="primary"
            disabled={isSubmitting}
            sx={{ mt: 3, mb: 2 }}
          >
            {isSubmitting ? "נרשם..." : "הרשמה"}
          </Button>

          {submitError && (
            <Typography color="error" variant="body2" align="center">
              {submitError}
            </Typography>
          )}
        </Box>
      </Paper>
    </Container>
  );
};

export default RegisterPage;