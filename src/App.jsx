import React from 'react';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { AuthProvider, useAuth } from './context/AuthContext';
import LoginPage from './pages/Auth/LoginPage';
import Layout from './components/Layout/Layout';
import AdminDashboard from './pages/Dashboard/AdminDashboard';
import UsersPage from './pages/Dashboard/UsersPage';
import ReceptionistDashboard from './pages/Dashboard/ReceptionistDashboard';
import DoctorDashboard from './pages/Dashboard/DoctorDashboard';
import PatientDashboard from './pages/Dashboard/PatientDashboard';

import { createTheme, ThemeProvider } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: {
      main: '#0d9488',
      light: '#14b8a6',
      dark: '#0f766e',
    },
    secondary: {
      main: '#64748b',
    },
    background: {
      default: '#f8fafc',
      paper: '#ffffff',
    },
    text: {
      primary: '#0f172a',
      secondary: '#64748b',
    },
  },
  typography: {
    fontFamily: "'Inter', 'Outfit', sans-serif",
    h4: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 800,
    },
    h3: {
      fontFamily: "'Outfit', sans-serif",
      fontWeight: 800,
    },
  },
  shape: {
    borderRadius: 8,
  },
  components: {
    MuiButton: {
      styleOverrides: {
        root: {
          textTransform: 'none',
          fontWeight: 600,
        },
      },
    },
  },
});

const PrivateRoute = ({ children }) => {
    const { isAuthenticated } = useAuth();
    return isAuthenticated ? <Layout>{children}</Layout> : <Navigate to="/login" />;
};

const Home = () => {
    const { isAuthenticated, user } = useAuth();
    if (!isAuthenticated) return <Navigate to="/login" />;
    
    const role = user?.role?.toLowerCase();
    if (role === 'admin') return <Navigate to="/admin" />;
    if (role === 'doctor') return <Navigate to="/doctor" />;
    if (role === 'receptionist') return <Navigate to="/receptionist" />;
    if (role === 'patient') return <Navigate to="/patient" />;
    return <Navigate to="/login" />;
};

function App() {
    return (
        <ThemeProvider theme={theme}>
            <AuthProvider>
                <BrowserRouter>
                    <Routes>
                        <Route path="/login" element={<LoginPage />} />
                        <Route path="/admin" element={<PrivateRoute><AdminDashboard /></PrivateRoute>} />
                        <Route path="/users" element={<PrivateRoute><UsersPage /></PrivateRoute>} />
                        <Route path="/receptionist" element={<PrivateRoute><ReceptionistDashboard /></PrivateRoute>} />
                        <Route path="/doctor" element={<PrivateRoute><DoctorDashboard /></PrivateRoute>} />
                        <Route path="/patient" element={<PrivateRoute><PatientDashboard /></PrivateRoute>} />
                        <Route path="/" element={<Home />} />
                    </Routes>
                </BrowserRouter>
            </AuthProvider>
        </ThemeProvider>
    );
}

export default App;
