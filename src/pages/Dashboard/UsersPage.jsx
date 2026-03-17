import React, { useState, useEffect } from 'react';
import { 
    Box, 
    Typography, 
    Button, 
    Table, 
    TableBody, 
    TableCell, 
    TableContainer, 
    TableHead, 
    TableRow, 
    Paper, 
    Chip,
    Dialog,
    DialogTitle,
    DialogContent,
    DialogActions,
    TextField,
    MenuItem,
    Alert,
    CircularProgress,
    IconButton
} from '@mui/material';
import { 
    PersonAdd as AddIcon, 
    Refresh as RefreshIcon,
    Search as SearchIcon
} from '@mui/icons-material';
import adminService from '../../services/adminService';

const UsersPage = () => {
    const [users, setUsers] = useState([]);
    const [loading, setLoading] = useState(true);
    const [showForm, setShowForm] = useState(false);
    const [newUserData, setNewUserData] = useState({ name: '', email: '', password: '', role: 'doctor' });
    const [error, setError] = useState('');
    const [submitting, setSubmitting] = useState(false);

    const getUsersList = async () => {
        setLoading(true);
        try {
            const data = await adminService.getUsers();
            setUsers(data);
        } catch (err) {
            console.error(err);
        } finally {
            setLoading(false);
        }
    };

    useEffect(() => {
        getUsersList();
    }, []);

    const createUser = async (e) => {
        e.preventDefault();
        setSubmitting(true);
        setError('');
        try {
            await adminService.createUser(newUserData);
            setShowForm(false);
            setNewUserData({ name: '', email: '', password: '', role: 'doctor' });
            getUsersList();
        } catch (err) {
            const errorMsg = err.response?.data?.message || err.response?.data?.error || 'Failed to create user';
            setError(errorMsg);
        } finally {
            setSubmitting(false);
        }
    };

    return (
        <Box>
            <Box sx={{ mb: 6, display: 'flex', justifyContent: 'space-between', alignItems: 'flex-end' }}>
                <Box>
                    <Typography variant="h4" color="text.primary" sx={{ fontWeight: 800, mb: 1, letterSpacing: '-1px' }}>Staff Members</Typography>
                </Box>
                <Box sx={{ display: 'flex', gap: 2 }}>
                    <IconButton onClick={getUsersList} disabled={loading}>
                        <RefreshIcon />
                    </IconButton>
                    <Button 
                        variant="contained" 
                        startIcon={<AddIcon />}
                        onClick={() => setShowForm(true)}
                        sx={{ borderRadius: 2, px: 3 }}
                    >
                        Add Member
                    </Button>
                </Box>
            </Box>

            {loading ? (
                <Box sx={{ display: 'flex', justifyContent: 'center', py: 8 }}>
                    <CircularProgress size={32} />
                </Box>
            ) : (
                <TableContainer component={Paper} elevation={0} sx={{ border: '1px solid', borderColor: 'divider', borderRadius: 3 }}>
                    <Table>
                        <TableHead sx={{ bgcolor: 'grey.50' }}>
                            <TableRow>
                                <TableCell sx={{ fontWeight: 700 }}>Name</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Email</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Role</TableCell>
                                <TableCell sx={{ fontWeight: 700 }}>Joined</TableCell>
                            </TableRow>
                        </TableHead>
                        <TableBody>
                            {users.map((user) => (
                                <TableRow key={user.id} hover>
                                    <TableCell sx={{ fontWeight: 600 }}>{user.name}</TableCell>
                                    <TableCell>{user.email}</TableCell>
                                    <TableCell>
                                        <Chip 
                                            label={user.role} 
                                            size="small" 
                                            color={
                                                user.role === 'doctor' ? 'primary' : 
                                                user.role === 'receptionist' ? 'secondary' : 
                                                'default'
                                            }
                                            sx={{ fontWeight: 700, textTransform: 'capitalize', borderRadius: 1.5 }}
                                        />
                                    </TableCell>
                                    <TableCell color="text.secondary">
                                        {new Date(user.createdAt).toLocaleDateString()}
                                    </TableCell>
                                </TableRow>
                            ))}
                        </TableBody>
                    </Table>
                </TableContainer>
            )}

            <Dialog open={showForm} onClose={() => setShowForm(false)} fullWidth maxWidth="xs">
                <DialogTitle sx={{ fontWeight: 800 }}>Add New Staff</DialogTitle>
                <form onSubmit={createUser}>
                    <DialogContent sx={{ pt: 1 }}>
                        <Box sx={{ display: 'flex', flexDirection: 'column', gap: 2.5 }}>
                            {error && <Alert severity="error">{error}</Alert>}
                            <TextField
                                label="Full Name"
                                fullWidth
                                required
                                value={newUserData.name}
                                onChange={(e) => setNewUserData({...newUserData, name: e.target.value})}
                            />
                            <TextField
                                label="Email Address"
                                type="email"
                                fullWidth
                                required
                                value={newUserData.email}
                                onChange={(e) => setNewUserData({...newUserData, email: e.target.value})}
                            />
                            <TextField
                                label="Password"
                                type="password"
                                fullWidth
                                required
                                value={newUserData.password}
                                onChange={(e) => setNewUserData({...newUserData, password: e.target.value})}
                            />
                            <TextField
                                select
                                label="Role"
                                fullWidth
                                required
                                value={newUserData.role}
                                onChange={(e) => setNewUserData({...newUserData, role: e.target.value})}
                            >
                                <MenuItem value="doctor">Doctor</MenuItem>
                                <MenuItem value="receptionist">Receptionist</MenuItem>
                                <MenuItem value="patient">Patient</MenuItem>
                            </TextField>
                        </Box>
                    </DialogContent>
                    <DialogActions sx={{ p: 3 }}>
                        <Button onClick={() => setShowForm(false)} color="inherit">Cancel</Button>
                        <Button 
                            type="submit" 
                            variant="contained" 
                            disabled={submitting}
                        >
                            {submitting ? 'Creating...' : 'Create Account'}
                        </Button>
                    </DialogActions>
                </form>
            </Dialog>
        </Box>
    );
};

export default UsersPage;
