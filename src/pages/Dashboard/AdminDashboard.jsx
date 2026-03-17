import React, { useState, useEffect } from 'react';
import { useAuth } from '../../context/AuthContext';
import adminService from '../../services/adminService';
import { 
    Grid, 
    Card, 
    Typography, 
    Box, 
    IconButton, 
    Button,
    CircularProgress,
    Paper
} from '@mui/material';
import { 
    PeopleAlt as UsersIcon, 
    EventNote as CalendarIcon, 
    ContentCopy as CopyIcon,
    NorthEast as ArrowIcon
} from '@mui/icons-material';

const AdminDashboard = () => {
    const { user } = useAuth();
    const [clinicInfo, setClinicInfo] = useState(null);
    const [loading, setLoading] = useState(true);

    useEffect(() => {
        const getClinicInfo = async () => {
            try {
                const data = await adminService.getClinicInfo();
                setClinicInfo(data);
            } catch (err) { console.error(err); }
            finally { setLoading(false); }
        };
        getClinicInfo();
    }, []);

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', alignItems: 'center', minHeight: '60vh' }}>
            <CircularProgress size={32} thickness={5} />
        </Box>
    );

    return (
        <Box>
            <Box sx={{ mb: 6 }}>
                <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-1px' }}>
                    Overview
                </Typography>
            </Box>

            <Grid container spacing={4}>
                <Grid item xs={12} lg={8}>
                    <Paper 
                        elevation={0}
                        sx={{ 
                            p: 6, 
                            borderRadius: 4, 
                            bgcolor: 'grey.900', 
                            color: 'common.white',
                            height: '100%',
                            display: 'flex',
                            flexDirection: 'column',
                            justifyContent: 'center'
                        }}
                    >
                        <Typography variant="overline" sx={{ opacity: 0.6, fontWeight: 700, letterSpacing: 1.5 }}>
                            CLINICAL ENTITY
                        </Typography>
                        <Typography variant="h3" sx={{ fontWeight: 800, mb: 4, mt: 1 }}>
                            {clinicInfo?.name || user?.clinicName}
                        </Typography>
                        
                        <Box sx={{ display: 'flex', gap: 2 }}>
                            <Box sx={{ 
                                bgcolor: 'rgba(255,255,255,0.1)', 
                                px: 2, py: 1, 
                                borderRadius: 2, 
                                display: 'flex', 
                                alignItems: 'center', 
                                gap: 1.5 
                            }}>
                                <Typography variant="body2" sx={{ fontWeight: 700, fontFamily: 'monospace' }}>
                                    {clinicInfo?.code || user?.clinicCode}
                                </Typography>
                                <IconButton size="small" sx={{ color: 'common.white', opacity: 0.6 }}>
                                    <CopyIcon fontSize="inherit" />
                                </IconButton>
                            </Box>
                        </Box>
                    </Paper>
                </Grid>

                
                <Grid item xs={12} lg={4}>
                    <Grid container spacing={3}>
                        <Grid item xs={12}>
                            <Card variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                    <Box sx={{ bgcolor: 'primary.main', color: 'white', p: 1.5, borderRadius: 2, display: 'flex' }}>
                                        <UsersIcon />
                                    </Box>
                                    <ArrowIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                                </Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: 1 }}>
                                    USERS
                                </Typography>
                                <Typography variant="h3" color="text.primary" sx={{ fontWeight: 700 }}>
                                    {clinicInfo?.usersCount ?? clinicInfo?.userCount ?? 0}
                                </Typography>
                            </Card>
                        </Grid>
                        
                        <Grid item xs={12}>
                            <Card variant="outlined" sx={{ p: 4, borderRadius: 3 }}>
                                <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                    <Box sx={{ bgcolor: 'grey.900', color: 'white', p: 1.5, borderRadius: 2, display: 'flex' }}>
                                        <CalendarIcon />
                                    </Box>
                                    <ArrowIcon sx={{ color: 'text.disabled', fontSize: 20 }} />
                                </Box>
                                <Typography variant="caption" sx={{ fontWeight: 700, color: 'text.secondary', letterSpacing: 1 }}>
                                    APPOINTMENTS
                                </Typography>
                                <Typography variant="h3" color="text.primary" sx={{ fontWeight: 700 }}>
                                    {clinicInfo?.appointmentsCount ?? clinicInfo?.appointmentCount ?? 0}
                                </Typography>
                            </Card>
                        </Grid>
                    </Grid>
                </Grid>
            </Grid>
        </Box>
    );
};

export default AdminDashboard;
