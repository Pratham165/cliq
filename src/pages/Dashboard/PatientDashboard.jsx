import React, { useState, useEffect, useMemo } from 'react';
import { 
    Box, 
    Typography, 
    Grid, 
    Card, 
    CardContent, 
    Paper, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Chip, 
    Button,
    CircularProgress,
    Alert,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Divider,
    Tabs,
    Tab,
    Avatar,
    IconButton
} from '@mui/material';
import { 
    EventNote as BookingIcon,
    History as HistoryIcon,
    AccessTime as TimeIcon,
    Description as ReportIcon,
    Medication as PrescriptionIcon,
    Person as PatientIcon,
    CheckCircle as DoneIcon,
    CalendarMonth as DateIcon
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import patientService from '../../services/patientService';

const PatientDashboard = () => {
    const { user } = useAuth();
    const [activeTab, setActiveTab] = useState(0);
    const [loading, setLoading] = useState(true);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [appointments, setAppointments] = useState([]);
    const [prescriptions, setPrescriptions] = useState([]);
    const [reports, setReports] = useState([]);

    const [showBooking, setShowBooking] = useState(false);
    const [submitting, setSubmitting] = useState(false);
    
    
    const todayStr = new Date().toISOString().split('T')[0];
    
    const [formData, setFormData] = useState({
        appointmentDate: todayStr,
        timeSlot: ''
    });

    const timeSlots = useMemo(() => {
        const slots = [];
        let start = 9 * 60;
        const end = 18 * 60; 
        
        while (start < end) {
            const h1 = Math.floor(start / 60).toString().padStart(2, '0');
            const m1 = (start % 60).toString().padStart(2, '0');
            
            start += 15;
            
            const h2 = Math.floor(start / 60).toString().padStart(2, '0');
            const m2 = (start % 60).toString().padStart(2, '0');
            
            slots.push(`${h1}:${m1}-${h2}:${m2}`);
            start += 15; 
        }
        return slots;
    }, []);

    const getPatientData = async () => {
        setLoading(true);
        setError('');
        try {
            const [aptData, prescData, reportData] = await Promise.all([
                patientService.getMyAppointments(),
                patientService.getMyPrescriptions(),
                patientService.getMyReports()
            ]);
            
            setAppointments(aptData);
            setPrescriptions(prescData);
            setReports(reportData);
            
        } catch (err) {
            console.error('Patient Load Error:', err);
            setError('Failed to sync patient records.');
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => { getPatientData(); }, []);

    const submitBooking = async (e) => {
        e.preventDefault();
        if (!formData.timeSlot) {
            setError('Please select a time slot.');
            return;
        }
        setSubmitting(true);
        setError('');
        try {
            await patientService.bookAppointment(formData);
            setSuccess('Appointment booked successfully!');
            setShowBooking(false);
            getPatientData();
            setTimeout(() => setSuccess(''), 4000);
        } catch (err) {
            setError(err.response?.data?.error || 'Booking failed. This slot might be taken.');
        } finally {
            setSubmitting(false);
        }
    };

    const switchTab = (event, newValue) => {
        setActiveTab(newValue);
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
            <CircularProgress thickness={5} size={50} />
        </Box>
    );

    return (
        <Box>
            
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Patient Hub</Typography>

                </Box>
                <Button 
                    variant="contained" 
                    startIcon={<BookingIcon />}
                    onClick={() => setShowBooking(true)}
                    sx={{ borderRadius: 3, px: 4, py: 1.2, boxShadow: 4 }}
                >
                    Book Appointment
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 4, borderRadius: 2 }}>{success}</Alert>}

            
            <Paper elevation={0} sx={{ borderBottom: '1px solid', borderColor: 'divider', mb: 4, bgcolor: 'transparent' }}>
                <Tabs value={activeTab} onChange={switchTab} sx={{ '& .MuiTab-root': { textTransform: 'none', fontWeight: 700, fontSize: '1rem', minWidth: 140 } }}>
                    <Tab label="Overview" />
                    <Tab label="My Appointments" />
                    <Tab label="Prescriptions" />
                    <Tab label="Reports" />
                </Tabs>
            </Paper>

            
            <Box>
               
                {activeTab === 0 && (
                    <Box>
                        <Paper sx={{ p: 4, borderRadius: 5, border: '1px solid', borderColor: 'divider' }} elevation={0}>
                            <Typography variant="h6" sx={{ fontWeight: 800, mb: 4 }}>Upcoming Consultation</Typography>
                            {appointments.length > 0 ? (
                                <Box sx={{ display: 'flex', alignItems: 'center', gap: 3, p: 2, bgcolor: 'grey.50', borderRadius: 4 }}>
                                    <Avatar sx={{ width: 72, height: 72, bgcolor: 'primary.main', fontSize: 32 }}><PatientIcon /></Avatar>
                                    <Box>
                                        <Typography variant="h6" sx={{ fontWeight: 800 }}>{new Date(appointments[0].appointmentDate).toLocaleDateString(undefined, { weekday: 'long', month: 'long', day: 'numeric' })}</Typography>
                                        <Typography variant="subtitle1" color="primary.main" sx={{ fontWeight: 700 }}>Slot: {appointments[0].timeSlot}</Typography>
                                        <Typography variant="body2" color="text.secondary" sx={{ mt: 0.5 }}>General Consultation • {user?.clinicName}</Typography>
                                    </Box>
                                </Box>
                            ) : (
                                <Box sx={{ textAlign: 'center', py: 6 }}>
                                    <Typography color="text.secondary">You have no upcoming appointments.</Typography>
                                    <Button variant="outlined" sx={{ mt: 2, borderRadius: 2 }} onClick={() => setShowBooking(true)}>Book Now</Button>
                                </Box>
                            )}
                        </Paper>
                    </Box>
                )}

                
                {activeTab === 1 && (
                    <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4, overflow: 'hidden' }}>
                        <Table>
                            <TableHead sx={{ bgcolor: 'grey.50' }}>
                                <TableRow>
                                    <TableCell sx={{ fontWeight: 700 }}>DATE</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>TIME SLOT</TableCell>
                                    <TableCell sx={{ fontWeight: 700 }}>STATUS</TableCell>
                                    <TableCell align="right" sx={{ fontWeight: 700 }}>TOKEN</TableCell>
                                </TableRow>
                            </TableHead>
                            <TableBody>
                                {appointments.length === 0 ? (
                                    <TableRow><TableCell colSpan={4} align="center" sx={{ py: 10 }}><Typography color="text.secondary">No appointment history found.</Typography></TableCell></TableRow>
                                ) : (
                                    appointments.map((apt) => (
                                        <TableRow key={apt.id} hover>
                                            <TableCell sx={{ py: 2.5 }}><Typography variant="body2" sx={{ fontWeight: 700 }}>{new Date(apt.appointmentDate).toLocaleDateString()}</Typography></TableCell>
                                            <TableCell><Typography variant="body2" sx={{ fontWeight: 600, color: 'primary.main' }}>{apt.timeSlot}</Typography></TableCell>
                                            <TableCell>
                                                <Chip 
                                                    label={apt.status.replace('_', ' ')} 
                                                    size="small" 
                                                    color={apt.status === 'scheduled' || apt.status === 'queued' ? 'primary' : 'default'}
                                                    sx={{ fontWeight: 700, textTransform: 'uppercase', fontSize: '0.65rem' }} 
                                                />
                                            </TableCell>
                                            <TableCell align="right">
                                                <Typography variant="h6" sx={{ fontWeight: 900 }}>{apt.queueEntry?.tokenNumber ? `#${apt.queueEntry.tokenNumber}` : '—'}</Typography>
                                            </TableCell>
                                        </TableRow>
                                    ))
                                )}
                            </TableBody>
                        </Table>
                    </TableContainer>
                )}

               
                {activeTab === 2 && (
                    <Grid container spacing={3}>
                        {prescriptions.length === 0 ? (
                            <Grid size={{ xs: 12 }} sx={{ textAlign: 'center', py: 10 }}>
                                <PrescriptionIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
                                <Typography color="text.secondary" variant="h6">No prescriptions found.</Typography>
                            </Grid>
                        ) : (
                            prescriptions.map((presc) => (
                                <Grid size={{ xs: 12, md: 6 }} key={presc.id}>
                                    <Card sx={{ p: 3, borderRadius: 4, border: '1px solid', borderColor: 'divider', boxShadow: 'none' }} elevation={0}>
                                        <Box sx={{ display: 'flex', justifyContent: 'space-between', mb: 3 }}>
                                            <Box>
                                                <Typography variant="h6" sx={{ fontWeight: 800 }}>Medication Record</Typography>
                                                <Typography variant="body2" color="text.secondary">Prescribed on {new Date(presc.createdAt).toLocaleDateString()}</Typography>
                                            </Box>
                                        </Box>
                                        <Divider sx={{ mb: 3 }} />
                                        <Box sx={{ mb: 2 }}>
                                            {presc.medicines?.map((m, idx) => (
                                                <Typography key={idx} variant="body1" sx={{ fontWeight: 600, mb: 1 }}>
                                                    • {m.name} ({m.dosage}) - {m.duration}
                                                </Typography>
                                            ))}
                                        </Box>
                                        <Typography variant="body2" color="text.secondary" sx={{ fontStyle: 'italic', bgcolor: 'grey.50', p: 2, borderRadius: 2 }}>
                                            Notes: {presc.notes || 'No additional notes provided.'}
                                        </Typography>
                                    </Card>
                                </Grid>
                            ))
                        )}
                    </Grid>
                )}

                
                {activeTab === 3 && (
                    <Grid container spacing={3}>
                        {reports.length === 0 ? (
                            <Grid size={{ xs: 12 }} sx={{ textAlign: 'center', py: 10 }}>
                                <ReportIcon sx={{ fontSize: 64, color: 'text.disabled', mb: 2, opacity: 0.5 }} />
                                <Typography color="text.secondary" variant="h6">No medical reports found.</Typography>
                            </Grid>
                        ) : (
                            reports.map((report) => (
                                <Grid size={{ xs: 12 }} key={report.id}>
                                    <Paper sx={{ p: 3, display: 'flex', alignItems: 'center', justifyContent: 'space-between', borderRadius: 4, border: '1px solid', borderColor: 'divider' }} elevation={0}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 3 }}>
                                            <Avatar sx={{ width: 56, height: 56, bgcolor: 'secondary.light' }}><ReportIcon /></Avatar>
                                            <Box>
                                                <Typography variant="h6" sx={{ fontWeight: 800 }}>{report.diagnosis}</Typography>
                                                <Typography variant="body2" color="text.secondary">Tests: {report.testRecommended || 'None'}</Typography>
                                                <Typography variant="caption" color="primary.main" sx={{ fontWeight: 700 }}>ID: #{report.id} • {new Date(report.createdAt).toLocaleDateString()}</Typography>
                                            </Box>
                                        </Box>
                                    </Paper>
                                </Grid>
                            ))
                        )}
                    </Grid>
                )}
            </Box>

            
            <Dialog 
                open={showBooking} 
                onClose={() => setShowBooking(false)} 
                fullWidth 
                maxWidth="xs"
                PaperProps={{ sx: { borderRadius: 4, p: 1 } }}
            >
                <DialogTitle sx={{ fontWeight: 900, fontSize: '1.5rem', pb: 1 }}>Book Appointment</DialogTitle>
                <form onSubmit={submitBooking}>
                    <DialogContent>
                        <Typography variant="body2" color="text.secondary" sx={{ mb: 4 }}>Select your preferred date and available 15-minute time slot.</Typography>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 3 }}>
                            <TextField
                                label="Appointment Date"
                                type="date"
                                fullWidth
                                required
                                value={formData.appointmentDate}
                                onChange={(e) => setFormData({...formData, appointmentDate: e.target.value})}
                                InputLabelProps={{ shrink: true }}
                                inputProps={{ min: todayStr }}
                            />
                            <TextField
                                select
                                label="Available Time Slot"
                                fullWidth
                                required
                                value={formData.timeSlot}
                                onChange={(e) => setFormData({...formData, timeSlot: e.target.value})}
                                helperText="Slots are scheduled with 15-minute intervals"
                            >
                                {timeSlots.map((slot) => (
                                    <MenuItem key={slot} value={slot}>
                                        <Box sx={{ display: 'flex', alignItems: 'center', gap: 1 }}>
                                            <TimeIcon fontSize="small" color="action" />
                                            {slot}
                                        </Box>
                                    </MenuItem>
                                ))}
                            </TextField>
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3, pt: 1 }}>
                        <Button onClick={() => setShowBooking(false)} color="inherit" sx={{ fontWeight: 700 }}>Cancel</Button>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            disabled={submitting}
                            sx={{ px: 5, borderRadius: 2, fontWeight: 800 }}
                        >
                            {submitting ? 'Confirming...' : 'Book Now'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default PatientDashboard;
