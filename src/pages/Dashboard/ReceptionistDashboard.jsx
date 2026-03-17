import React, { useState, useEffect } from 'react';
import { 
    Box, 
    Typography, 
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
    Tooltip,
    Alert,
    Divider
} from '@mui/material';
import { 
    Refresh as RefreshIcon,
    CheckCircle as CheckIcon,
    PlayArrow as StartIcon,
    Block as SkipIcon,
    Person as PatientIcon
} from '@mui/icons-material';
import queueService from '../../services/queueService';

const ReceptionistDashboard = () => {
    const [queue, setQueue] = useState([]);
    const [loading, setLoading] = useState(true);
    const [refreshing, setRefreshing] = useState(false);
    const [error, setError] = useState('');
    const [success, setSuccess] = useState('');

    const getQueue = async (isManual = false) => {
        if (isManual) setRefreshing(true);
        else setLoading(true);
        
        try {
            const today = new Date().toISOString().split('T')[0];
            const data = await queueService.getQueue(today);
            setQueue(data);
            setError('');
        } catch (err) {
            console.error('Queue Fetch Error:', err.response?.data);
            const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Failed to load queue data';
            setError(errorMsg);
        } finally {
            setLoading(false);
            setRefreshing(false);
        }
    };

    useEffect(() => { getQueue(); }, []);

    const changeStatus = async (id, newStatus) => {
        try {
            await queueService.updateStatus(id, newStatus);
            setSuccess(`Patient marked as ${newStatus}`);
            getQueue(true);
            setTimeout(() => setSuccess(''), 3000);
        } catch (err) {
            setError(err.response?.data?.error || 'Failed to update status');
        }
    };

    const renderStatusBadge = (status) => {
        switch (status) {
            case 'in-progress':
            case 'in_progress':
                return <Chip label="In Progress" sx={{ bgcolor: '#e0f2fe', color: '#0369a1', fontWeight: 700, borderRadius: '6px', fontSize: '0.75rem', height: '24px', textTransform: 'uppercase' }} />;
            case 'done':
                return <Chip label="Done" sx={{ bgcolor: '#dcfce7', color: '#15803d', fontWeight: 700, borderRadius: '6px', fontSize: '0.75rem', height: '24px', textTransform: 'uppercase' }} />;
            case 'skipped':
                return <Chip label="Skipped" sx={{ bgcolor: '#fee2e2', color: '#b91c1c', fontWeight: 700, borderRadius: '6px', fontSize: '0.75rem', height: '24px', textTransform: 'uppercase' }} />;
            default:
                return <Chip label="Waiting" sx={{ bgcolor: '#f1f5f9', color: '#475569', fontWeight: 700, borderRadius: '6px', fontSize: '0.75rem', height: '24px', textTransform: 'uppercase' }} />;
        }
    };

    return (
        <Box>
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start' }}>
                <Box>
                    <Typography variant="h4" sx={{ fontWeight: 800, mb: 1 }}>CliQ</Typography>
                </Box>
                <Button 
                    variant="outlined" 
                    onClick={() => getQueue(true)} 
                    startIcon={refreshing ? <CircularProgress size={16} color="inherit" /> : <RefreshIcon />}
                    disabled={refreshing}
                    sx={{ borderRadius: 2, height: 40 }}
                >
                    Refresh
                </Button>
            </Box>

            {error && <Alert severity="error" sx={{ mb: 4, borderRadius: 2 }}>{error}</Alert>}
            {success && <Alert severity="success" sx={{ mb: 4, borderRadius: 2 }}>{success}</Alert>}

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 10 }}>
                    <CircularProgress size={40} thickness={5} />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 4 }}>
                    <Table>
                        <TableHead>
                            <TableRow sx={{ bgcolor: 'grey.50' }}>
                                <TableCell sx={{ fontWeight: 700 }}>TOKEN</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>PATIENT NAME</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>TIME SLOT</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>STATUS</TableCell>
                                <TableCell align="right" sx={{ fontWeight: 700 }}>CONTROL</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {queue.length === 0 ? (
                                <TableRow>
                                    <TableCell colSpan={5} align="center" sx={{ py: 10 }}>
                                        <Typography color="text.secondary">No patient entries for today's queue.</Typography>
                                    </TableCell>
                                </TableRow>
                            ) : (
                                queue.map((item) => (
                                    <TableRow key={item.id} hover sx={{ '& td': { py: 2.5 } }}>
                                        <TableCell sx={{ fontWeight: 900, color: 'primary.main', fontSize: '1rem' }}>
                                            #{item.tokenNumber}
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 600 }}>{item.appointment?.patient?.name || item.patientName}</Typography>
                                        </TableCell>
                                        <TableCell>
                                            <Typography variant="body2" sx={{ fontWeight: 500 }}>
                                                {item.appointment?.timeSlot || (item.startTime && item.endTime ? `${item.startTime.substring(0,5)}-${item.endTime.substring(0,5)}` : '—')}
                                            </Typography>
                                        </TableCell>
                                        <TableCell>
                                            {renderStatusBadge(item.status)}
                                        </TableCell>
                                        <TableCell align="right">
                                            <Box sx={{ display: 'flex', gap: 1, justifyContent: 'flex-end' }}>
                                                {item.status === 'waiting' && (
                                                    <>
                                                        <Button
                                                            size="small"
                                                            variant="contained"
                                                            color="primary"
                                                            onClick={() => changeStatus(item.id, 'in-progress')}
                                                            sx={{ borderRadius: 1.5, px: 2, textTransform: 'none', fontWeight: 700 }}
                                                        >
                                                            In Progress
                                                        </Button>
                                                        <Button
                                                            size="small"
                                                            variant="outlined"
                                                            color="error"
                                                            onClick={() => changeStatus(item.id, 'skipped')}
                                                            sx={{ borderRadius: 1.5, px: 2, textTransform: 'none', fontWeight: 700 }}
                                                        >
                                                            Skip
                                                        </Button>
                                                    </>
                                                )}
                                                {(item.status === 'in-progress' || item.status === 'in_progress') && (
                                                    <Button
                                                        size="small"
                                                        variant="contained"
                                                        color="success"
                                                        startIcon={<CheckIcon />}
                                                        onClick={() => changeStatus(item.id, 'done')}
                                                        sx={{ borderRadius: 1.5, px: 2, textTransform: 'none', fontWeight: 700 }}
                                                    >
                                                        Done
                                                    </Button>
                                                )}
                                            </Box>
                                        </TableCell>
                                    </TableRow>
                                ))
                            )}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}
        </Box>
    );
};

export default ReceptionistDashboard;
