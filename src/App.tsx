import "./App.css";
import { Navigate, Route, Routes } from "react-router-dom";
import { useAuth } from "./context/auth-context";
import { TicketProvider } from "./context/TicketContext";
import RoleGuard from "./guards/auth-guard";
import { Box } from "@mui/material";
import Footer from "./components/Layout/Footer";
import LoadingScreen from "./components/common/LoadingScreen";

import LoginPage from "./pages/LoginPage";
import RegisterPage from "./pages/RegisterPage";
import NotFoundPage from "./pages/NotFoundPage";
import DashboardPage from "./pages/DashboardPage";
import AdminDashboard from "./pages/AdminDashboard";
import AgentDashboard from "./pages/AgentDashboard";
import CustomerDashboard from "./pages/CustomerDashboard";
import AdminUsersPage from "./pages/AdminUsersPage";
import UnauthorizedPage from "./pages/UnauthorizedPage";
import TicketDetailsPage from "./pages/TicketDetailsPage";

import { AdminTicketsPage } from "./pages/AdminTicketsPage";
import { AgentTicketsPage } from "./pages/AgentTicketsPage";
import { CustomerTicketsPage } from "./pages/CustomerTicketsPage";

import AddTicket from "./components/Tickets/addTicket";

function SmartTicketsRouter() {
  const { user } = useAuth();

  if (user?.role === "admin") {
    return <AdminTicketsPage />;
  } else if (user?.role === "agent") {
    return <AgentTicketsPage />;
  } else if (user?.role === "customer") {
    return <CustomerTicketsPage />;
  }

  return <Navigate to="/404" />;
}

function App() {
  const { isLoading, isAuthenticated } = useAuth();

  if (isLoading) {
    return <LoadingScreen message="Loading your session..." />;
  }

  return (
    <TicketProvider>
      <Box
        sx={{ minHeight: "100vh", display: "flex", flexDirection: "column" }}
      >
        <Box sx={{ flex: 1 }}>
          <Routes>
            {}
            <Route
              path="/login"
              element={
                !isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" />
              }
            />
            <Route
              path="/register"
              element={
                !isAuthenticated ? (
                  <RegisterPage />
                ) : (
                  <Navigate to="/dashboard" />
                )
              }
            />

            <Route path="/unauthorized" element={<UnauthorizedPage />} />

            {}

            {}
            <Route
              element={
                <RoleGuard allowedRoles={["admin", "agent", "customer"]} />
              }
            >
              <Route path="/dashboard" element={<DashboardPage />} />

              {}
              <Route path="/tickets" element={<SmartTicketsRouter />} />

              {}
              <Route path="/tickets/:id" element={<TicketDetailsPage />} />
            </Route>

            {}
            <Route element={<RoleGuard allowedRoles={["customer"]} />}>
              <Route path="/tickets/new" element={<AddTicket />} />
            </Route>

            {}
            <Route element={<RoleGuard allowedRoles={["admin"]} />}>
              <Route path="/admin" element={<AdminDashboard />} />
              <Route path="/admin/users" element={<AdminUsersPage />} />
            </Route>

            {}
            <Route element={<RoleGuard allowedRoles={["agent"]} />}>
              <Route path="/agent" element={<AgentDashboard />} />
            </Route>

            {}
            <Route element={<RoleGuard allowedRoles={["customer"]} />}>
              <Route path="/customer" element={<CustomerDashboard />} />
            </Route>

            {}
            <Route
              path="/"
              element={
                isAuthenticated ? (
                  <Navigate to="/dashboard" />
                ) : (
                  <Navigate to="/register" />
                )
              }
            />

            {}
            <Route path="/404" element={<NotFoundPage />} />
            <Route path="*" element={<Navigate to="/404" />} />
          </Routes>
        </Box>
        <Footer />
      </Box>
    </TicketProvider>
  );
}

export default App;
