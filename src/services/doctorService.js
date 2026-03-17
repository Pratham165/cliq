import api from '../api/api';

const doctorService = {
    getTodayQueue: () => api.get('/doctor/queue').then(res => res.data),

    addPrescription: (appointmentId, data) =>
        api.post(`/prescriptions/${appointmentId}`, data).then(res => res.data),

    addReport: (appointmentId, data) =>
        api.post(`/reports/${appointmentId}`, data).then(res => res.data)
};

export default doctorService;
