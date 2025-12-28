// import { useState } from 'react'
// import './App.css'
// import LoginPage from './pages/LoginPage'
// import { useAuth } from './context/auth-context'
// import { Navigate, Route, Routes } from 'react-router-dom';
// import RoleGuard from './guards/auth-guard';
// import DashboardPage from './pages/DashboardPage';
// import CustomerDashboard from './pages/CustomerDashboard';
// import AgentDashboard from './pages/AgentDashboard.tsx';
// import AdminDashboard from './pages/AdminDashboard.tsx';
// import RegisterPage from './pages/RegisterPage.tsx';
// import AdminUsersPage from './pages/AdminUsersPage.tsx'; // 1. ייבוא הדף החדש
// import NotFound from './pages/NotFoundPage.tsx';

// function App() {
//   const { isLoading, isAuthenticated } = useAuth();

//   if (isLoading) {
//     return <div>רק רגע🤌</div>
//   }

//   return (
//     <Routes>
//       <Route path="/login" element={!isAuthenticated ? <LoginPage /> : <Navigate to="/" />} />

//       {/* גישה לכל המשתמשים המחוברים */}
//       <Route element={<RoleGuard allowedRoles={['admin', 'agent', 'customer']} />}>
//         <Route path='/' element={<DashboardPage />} />
//       </Route>

//       {/* גישה למנהלים בלבד */}
//       <Route element={<RoleGuard allowedRoles={['admin']} />}>
//         <Route path='admin' element={<AdminDashboard />} />
//         {/* 2. הוספת הניתוב לניהול משתמשים */}
//         <Route path='admin/users' element={<AdminUsersPage />} />
//       </Route >

//       <Route element={<RoleGuard allowedRoles={['agent']} />}>
//         <Route path='agent' element={<AgentDashboard />} />
//       </Route >

//       <Route element={<RoleGuard allowedRoles={['customer']} />}>
//         <Route path='customer' element={<CustomerDashboard />} />
//       </Route >

//       <Route path="/404" element={<NotFound />} />
//       <Route path="*" element={<NotFound />} />
//     </Routes>
//   );
// }

// export default App;import './App.css';
import './App.css';
import { Navigate, Route, Routes } from 'react-router-dom';
import { useAuth } from './context/auth-context';
import { TicketProvider } from './context/TicketContext';
import RoleGuard from './guards/auth-guard';
import { Box } from '@mui/material';
import Footer from './components/Layout/Footer';
import LoadingScreen from './components/common/LoadingScreen';

// Pages
import LoginPage from './pages/LoginPage';
import RegisterPage from './pages/RegisterPage';
import NotFoundPage from './pages/NotFoundPage';
import DashboardPage from './pages/DashboardPage';
import AdminDashboard from './pages/AdminDashboard';
import AgentDashboard from './pages/AgentDashboard';
import CustomerDashboard from './pages/CustomerDashboard';
import AdminUsersPage from './pages/AdminUsersPage';
import UnauthorizedPage from './pages/UnauthorizedPage';
import TicketDetailsPage from './pages/TicketDetailsPage';

// Tickets Pages - role-specific
import { AdminTicketsPage } from './pages/AdminTicketsPage';
import { AgentTicketsPage } from './pages/AgentTicketsPage';
import { CustomerTicketsPage } from './pages/CustomerTicketsPage';

// Tickets components
import AddTicket from './components/Tickets/addTicket';

function SmartTicketsRouter() {
  const { user } = useAuth();

  if (user?.role === 'admin') {
    return <AdminTicketsPage />;
  } else if (user?.role === 'agent') {
    return <AgentTicketsPage />;
  } else if (user?.role === 'customer') {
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
    <Box sx={{ minHeight: '100vh', display: 'flex', flexDirection: 'column' }}>
    <Box sx={{ flex: 1 }}>
    <Routes>
      {/* Public Routes - אין צורך באימות */}
      <Route
        path="/login"
        element={!isAuthenticated ? <LoginPage /> : <Navigate to="/dashboard" />}
      />
      <Route
        path="/register"
        element={!isAuthenticated ? <RegisterPage /> : <Navigate to="/dashboard" />}
      />

      <Route path="/unauthorized" element={<UnauthorizedPage />} />

      {/* Protected Routes - כל המסכים הבאים דורשים אימות */}
      
      {/* /dashboard - נגיש לכל המשתמשים המחוברים */}
      <Route element={<RoleGuard allowedRoles={['admin', 'agent', 'customer']} />}>
        <Route path="/dashboard" element={<DashboardPage />} />
        
        {/* /tickets - רשימת טיקטים (נגיש לכולם) */}
        <Route path="/tickets" element={<SmartTicketsRouter />} />
        
        {/* /tickets/:id - פרטי טיקט ותגובות (נגיש לכולם) */}
        <Route path="/tickets/:id" element={<TicketDetailsPage />} />
      </Route>

      {/* /tickets/new - פתיחת טיקט חדש (רק ל-Customer) */}
      <Route element={<RoleGuard allowedRoles={['customer']} />}>
        <Route path="/tickets/new" element={<AddTicket />} />
      </Route>

      {/* Admin Routes - רק למנהלים */}
      <Route element={<RoleGuard allowedRoles={['admin']} />}>
        <Route path="/admin" element={<AdminDashboard />} />
        <Route path="/admin/users" element={<AdminUsersPage />} />
      </Route>

      {/* Agent Routes - רק לסוכנים */}
      <Route element={<RoleGuard allowedRoles={['agent']} />}>
        <Route path="/agent" element={<AgentDashboard />} />
      </Route>

      {/* Customer Routes - רק ללקוחות */}
      <Route element={<RoleGuard allowedRoles={['customer']} />}>
        <Route path="/customer" element={<CustomerDashboard />} />
      </Route>

      {/* Redirect root to dashboard */}
      <Route 
        path="/" 
        element={
          isAuthenticated ? <Navigate to="/dashboard" /> : <Navigate to="/register" />
        } 
      />

      {/* 404 Page */}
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