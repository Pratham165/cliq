import React, { useState, useEffect } from 'react';
import { 
    Box, 
    Typography, 
    Grid, 
    Card, 
    Paper, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Chip, 
    Button,
    IconButton,
    CircularProgress,
    Alert,
    Avatar,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    Divider,
    Stack
} from '@mui/material';
import { 
    Refresh as RefreshIcon,
    Sync as ProcessIcon,
    Medication as PrescriptionIcon,
    Description as ReportIcon,
    Person as PatientIcon,
    Add as AddIcon,
    Delete as DeleteIcon
} from '@mui/icons-material';
import { useAuth } from '../../context/AuthContext';
import doctorService from '../../services/doctorService';

const DoctorDashboard = () => {
    const { user } = useAuth();
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const [openPresc, setOpenPresc] = useState(false);
    const [selectedAptId, setSelectedAptId] = useState(null);
    const [prescForm, setPrescForm] = useState({
        medicines: [{ name: '', dosage: '', duration: '' }],
        notes: ''
    });

    const [openReport, setOpenReport] = useState(false);
    const [reportDetails, setReportDetails] = useState({
        diagnosis: '',
        testRecommended: '',
        remarks: ''
    });

    const refreshQueue = async (isManual = false) => {
        if (isManual) setRefreshing(true);
        else setLoading(true);
        
        try {
            const data = await doctorService.getTodayQueue();
            setQueue(data);
            setError('');
        } catch (err) {
            setError('Failed to fetch patient queue.');
            console.error(err);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => { refreshQueue(); }, []);

    const handlePrescriptionSubmit = async (e) => {
        e.preventDefault();
        try {
            await doctorService.addPrescription(selectedAptId, prescForm);
            setSuccess('Prescription added successfully');
            setTimeout(() => setSuccess(''), 3000);
            setOpenPresc(false);
            setPrescForm({ medicines: [{ name: '', dosage: '', duration: '' }], notes: '' });
        } catch (err) {
            setError('Failed to save prescription');
        }
    };

    const handleReportSubmit = async (e) => {
        e.preventDefault();
        try {
            await doctorService.addReport(selectedAptId, reportDetails);
            setSuccess('Medical report saved');
            setTimeout(() => setSuccess(''), 3000);
            setOpenReport(false);
            setReportDetails({ diagnosis: '', testRecommended: '', remarks: '' });
        } catch (err) {
            setError('Failed to save report');
        }
    };

    const updateMedicineField = (index, field, value) => {
        const updated = [...prescForm.medicines];
        updated[index][field] = value;
        setPrescForm({ ...prescForm, medicines: updated });
    };

    const addMedicine = () => {
        setPrescForm({
            ...prescForm,
            medicines: [...prescForm.medicines, { name: '', dosage: '', duration: '' }]
        });
    };

    const removeMedicine = (index) => {
        const filtered = prescForm.medicines.filter((_, i) => i !== index);
        setPrescForm({ ...prescForm, medicines: filtered });
    };

    if (loading) return (
        <Box sx={{ display: 'flex', justifyContent: 'center', py: 20 }}>
            <CircularProgress />
        </Box>
    );

    return (
        <Box>
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>Doctor's Hub</Typography>
                </Box>
                <IconButton onClick={() => refreshQueue(true)} disabled={refreshing} sx={{ bgcolor: 'background.paper', border: '1px solid', borderColor: 'divider' }}>
                    <RefreshIcon sx={{ animation: refreshing ? 'spin 1s linear infinite' : 'none' }} />
                </IconButton>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 4, borderRadius: 2 }}>{success}</Alert>}            <Paper variant="outlined" sx={{ borderRadius: 4, overflow: 'hidden' }}>
                <TableContainer>
                    <Table>
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 700 }}>Token</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Patient</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Status</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 700 }}>Actions</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {queue.length === 0 ? (
                                <TableRow><TableCell colSpan={4} align="center" sx={{ py: 10 }}><Typography color="text.secondary">No appointments scheduled today.</Typography></TableCell></TableRow>
                            ) : (
                                queue.map((item) => (
                                    <TableRow key={item.id} hover>
                                        <TableCell sx={{ fontWeight: 900, color: 'primary.main' }}>#{item.tokenNumber}</TableCell>
                                        <TableCell sx={{ fontWeight: 600 }}>{item.patientName}</TableCell>
                                        <TableCell>
                                            <Chip 
                                                label={item.status.replace('-', ' ')} 
                                                size="small" 
                                                color={(item.status === 'in-progress' || item.status === 'in_progress') ? 'primary' : 'default'}
                                                sx={{ fontWeight: 700, textTransform: 'capitalize' }} 
                                            />
                                        </TableCell>
                                        <TableCell align="right">
                                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                                {(item.status === 'in-progress' || item.status === 'in_progress') && (
                                                    <>
                                                        <Button 
                                                            variant="contained" 
                                                            size="small"
                                                            startIcon={<PrescriptionIcon />} 
                                                            onClick={() => { setSelectedAptId(item.appointmentId); setOpenPresc(true); }}
                                                            sx={{ borderRadius: 1.5, textTransform: 'none' }}
                                                        >
                                                            Prescribe
                                                        </Button>
                                                        <Button 
                                                            variant="outlined" 
                                                            size="small"
                                                            startIcon={<ReportIcon />} 
                                                            onClick={() => { setSelectedAptId(item.appointmentId); setOpenReport(true); }}
                                                            sx={{ borderRadius: 1.5, textTransform: 'none' }}
                                                        >
                                                            Report
                                                        </Button>
                                                    </>
                                                )}
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            </Paper>

            
            <Dialog open={openPresc} onClose={() => setOpenPresc(false)} fullWidth maxWidth="sm">
                <DialogTitle sx={{ fontWeight: 800 }}>New Prescription</DialogTitle>
                <form onSubmit={handlePrescriptionSubmit}>
                    <DialogContent dividers>
                        <Typography variant="overline" sx={{ color: 'text.secondary', fontWeight: 700 }}>MEDICINES</Typography>
                        {prescForm.medicines.map((med, index) => (
                            <Box key={index} sx={{ display: 'flex', gap: 2, mb: 2, mt: 1 }}>
                                <TextField 
                                    label="Medicine Name" 
                                    fullWidth size="small"
                                    value={med.name}
                                    onChange={(e) => updateMedicineField(index, 'name', e.target.value)}
                                    required 
                                />
                                <TextField 
                                    label="Dosage" 
                                    size="small"
                                    value={med.dosage}
                                    onChange={(e) => updateMedicineField(index, 'dosage', e.target.value)}
                                    required 
                                />
                                <TextField 
                                    label="Duration" 
                                    size="small"
                                    value={med.duration}
                                    onChange={(e) => updateMedicineField(index, 'duration', e.target.value)}
                                    required 
                                />
                                <IconButton color="error" onClick={() => removeMedicine(index)} disabled={prescForm.medicines.length === 1}>
                                    <DeleteIcon />
                                </IconButton>
                            </Box>
                        ))}
                        <Button startIcon={<AddIcon />} onClick={addMedicine} size="small" sx={{ mb: 3 }}>Add Another</Button>
                        <Divider sx={{ my: 2 }} />
                        <TextField 
                            label="Clinical Notes" 
                            fullWidth multiline rows={3} 
                            value={prescForm.notes}
                            onChange={(e) => setPrescForm({...prescForm, notes: e.target.value})}
                        />
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button onClick={() => setOpenPresc(false)} color="inherit">Cancel</Button>
                        <Button type="submit" variant="contained">Save Prescription</Button>
                    </DialogActions>
                </form>
            </Dialog>

           
            <Dialog open={openReport} onClose={() => setOpenReport(false)} fullWidth maxWidth="sm">
                <DialogTitle sx={{ fontWeight: 800 }}>Medical Report</DialogTitle>
                <form onSubmit={handleReportSubmit}>
                    <DialogContent dividers>
                        <Stack spacing={3}>
                            <TextField 
                                label="Diagnosis" 
                                fullWidth required multiline rows={2}
                                value={reportDetails.diagnosis}
                                onChange={(e) => setReportDetails({...reportDetails, diagnosis: e.target.value})}
                            />
                            <TextField 
                                label="Recommended Tests" 
                                fullWidth
                                value={reportDetails.testRecommended}
                                onChange={(e) => setReportDetails({...reportDetails, testRecommended: e.target.value})}
                            />
                            <TextField 
                                label="Doctor Remarks" 
                                fullWidth multiline rows={3}
                                value={reportDetails.remarks}
                                onChange={(e) => setReportDetails({...reportDetails, remarks: e.target.value})}
                            />
                        </Stack>
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button onClick={() => setOpenReport(false)} color="inherit">Cancel</Button>
                        <Button type="submit" variant="contained">Add to Profile</Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default DoctorDashboard;
