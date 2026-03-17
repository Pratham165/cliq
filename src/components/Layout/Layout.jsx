import React, { useState } from 'react';
import { useNavigate, useLocation } from 'react-router-dom';
import { useAuth } from '../../context/AuthContext';
import { 
    Box, 
    Drawer, 
    AppBar, 
    Toolbar, 
    List, 
    Typography, 
    Divider, 
    IconButton, 
    ListItem, 
    ListItemButton, 
    ListItemIcon, 
    ListItemText,
    Avatar,
    Tooltip
} from '@mui/material';
import { 
    Dashboard as DashIcon, 
    People as UsersIcon, 
    Logout as LogoutIcon,
    EventNote as CalendarIcon
} from '@mui/icons-material';

const drawerWidth = 280;

const getNavItems = (role) => {
    switch (role?.toLowerCase()) {
        case 'admin':
            return [
                { label: 'Dashboard', path: '/admin', icon: <DashIcon /> },
                { label: 'Staff Members', path: '/users', icon: <UsersIcon /> },
            ];
        case 'receptionist':
            return [
                { label: 'Daily Queue', path: '/receptionist', icon: <UsersIcon /> },
            ];
        case 'doctor':
            return [
                { label: 'Patient Queue', path: '/doctor', icon: <CalendarIcon /> },
            ];
        case 'patient':
            return [
                { label: 'My Health', path: '/patient', icon: <DashIcon /> },
            ];
        default:
            return [];
    }
};

const Layout = ({ children }) => {
    const { user, logout } = useAuth();
    const navigate = useNavigate();
    const location = useLocation();

    const handleLogout = () => {
        logout();
        navigate('/login');
    };

    const navItems = getNavItems(user?.role);

    return (
        <Box sx={{ display: 'flex', bgcolor: 'background.default', minHeight: '100vh' }}>
            {/* Sidebar */}
            <Drawer
                variant="permanent"
                sx={{
                    width: drawerWidth,
                    flexShrink: 0,
                    '& .MuiDrawer-paper': {
                        width: drawerWidth,
                        boxSizing: 'border-box',
                        borderRight: '1px solid',
                        borderColor: 'divider',
                        p: 3
                    },
                }}
            >
                <Box sx={{ display: 'flex', alignItems: 'center', gap: 2, mb: 6, px: 2 }}>
                    <Box sx={{ width: 32, height: 32, bgcolor: 'primary.main', borderRadius: 1.5 }} />
                    <Typography variant="h6" sx={{ fontWeight: 800, letterSpacing: '-0.5px' }}>
                        ClinicQueue
                    </Typography>
                </Box>

                <List sx={{ px: 0 }}>
                    {navItems.map((item) => {
                        const active = location.pathname === item.path;
                        return (
                            <ListItem key={item.path} disablePadding sx={{ mb: 0.5 }}>
                                <ListItemButton 
                                    onClick={() => navigate(item.path)}
                                    sx={{
                                        borderRadius: 2,
                                        bgcolor: active ? 'action.selected' : 'transparent',
                                        color: active ? 'primary.main' : 'text.secondary',
                                        '&:hover': { bgcolor: 'action.hover' }
                                    }}
                                >
                                    <ListItemIcon sx={{ color: active ? 'primary.main' : 'text.secondary', minWidth: 40 }}>
                                        {item.icon}
                                    </ListItemIcon>
                                    <ListItemText primary={item.label} primaryTypographyProps={{ fontSize: '14px', fontWeight: 600 }} />
                                </ListItemButton>
                            </ListItem>
                        );
                    })}
                </List>

                <Box sx={{ mt: 'auto' }}>
                    <ListItem disablePadding>
                        <ListItemButton 
                            onClick={handleLogout}
                            sx={{ borderRadius: 2, color: 'error.main', '&:hover': { bgcolor: 'error.lighter' } }}
                        >
                            <ListItemIcon sx={{ color: 'error.main', minWidth: 40 }}>
                                <LogoutIcon fontSize="small" />
                            </ListItemIcon>
                            <ListItemText primary="Sign Out" primaryTypographyProps={{ fontSize: '14px', fontWeight: 600 }} />
                        </ListItemButton>
                    </ListItem>
                </Box>
            </Drawer>

            {/* Main Content Area */}
            <Box component="main" sx={{ flexGrow: 1, display: 'flex', flexDirection: 'column', bgcolor: 'background.default' }}>
                <AppBar 
                    position="sticky" 
                    elevation={0} 
                    sx={{ 
                        bgcolor: 'background.paper', 
                        borderBottom: '1px solid', 
                        borderColor: 'divider',
                        color: 'text.primary'
                    }}
                >
                    <Toolbar sx={{ justifyContent: 'flex-end', px: 4 }}>
                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                            <Box sx={{ display: 'flex', alignItems: 'center', gap: 1.5 }}>
                                <Box sx={{ textAlign: 'right', display: { xs: 'none', sm: 'block' } }}>
                                    <Typography variant="body2" sx={{ fontWeight: 600, color: 'text.primary' }}>{user?.name}</Typography>
                                    <Typography variant="caption" sx={{ color: 'text.secondary' }}>{user?.role}</Typography>
                                </Box>
                                <Avatar sx={{ width: 40, height: 40, bgcolor: 'primary.light', fontSize: '16px', fontWeight: 700 }}>
                                    {user?.name?.charAt(0)}
                                </Avatar>
                            </Box>
                        </Box>
                    </Toolbar>
                </AppBar>

                <Box sx={{ p: 6, maxWidth: 1200, mx: 'auto', width: '100%' }}>
                    {children}
                </Box>
            </Box>
        </Box>
    );
};

export default Layout;
