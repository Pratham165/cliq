import api from '../api/api';

const queueService = {
    getQueue: (date) => {
        const params = date ? { date } : {};
        return api.get('/queue', { params }).then(res => res.data);
    },
    updateStatus: (id, status) =>
        api.patch(`/queue/${id}`, { status }).then(res => res.data)
};

export default queueService;
