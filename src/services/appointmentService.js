import api from '../api/api';

const appointmentService = {
   
    bookAppointment: async (appointmentData) => {
        try {
            const response = await api.post('/appointments', appointmentData);
            return response.data;
        } catch (error) {
            console.error('Error booking appointment:', error);
            throw error;
        }
    },

  
    getMyAppointments: async () => {
        try {
            const response = await api.get('/appointments/me');
            return response.data;
        } catch (error) {
            console.error('Error fetching appointments:', error);
            throw error;
        }
    }
};

export default appointmentService;
