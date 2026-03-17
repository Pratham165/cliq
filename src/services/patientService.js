import api from '../api/api';

const patientService = {
    bookAppointment: (data) => api.post('/appointments', data).then(res => res.data),
    getMyAppointments: () => api.get('/appointments/my').then(res => res.data),
    getAppointmentDetails: (id) => api.get(`/appointments/${id}`).then(res => res.data),
    getMyPrescriptions: () => api.get('/prescriptions/my').then(res => res.data),
    getMyReports: () => api.get('/reports/my').then(res => res.data)
};

export default patientService;
