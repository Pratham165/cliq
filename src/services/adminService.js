import api from '../api/api';

const adminService = {
    getClinicInfo: () => api.get('/admin/clinic').then(res => res.data),
    getUsers: () => api.get('/admin/users').then(res => res.data),
    createUser: (userData) => api.post('/admin/users', userData).then(res => res.data)
};

export default adminService;
