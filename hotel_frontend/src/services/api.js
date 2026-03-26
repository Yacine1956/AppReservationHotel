import axios from 'axios';

const api = axios.create({
    baseURL: 'http://localhost:8000/api',
    headers: {
        'Content-Type': 'application/json',
        'Accept': 'application/json',
    },
});

api.interceptors.request.use((config) => {
    const token = localStorage.getItem('token');
    if (token) {
        config.headers.Authorization = `Bearer ${token}`;
    }
    return config;
});

export const register  = (data) => api.post('/register', data);
export const login     = (data) => api.post('/login', data);
export const logout    = ()     => api.post('/logout');
export const getMe     = ()     => api.get('/me');

export const getHotels          = (params)          => api.get('/hotels', { params });
export const getHotel           = (id)              => api.get(`/hotels/${id}`);
export const getRooms           = (hotelId)         => api.get(`/hotels/${hotelId}/rooms`);
export const checkAvailability  = (roomId, params)  => api.get(`/rooms/${roomId}/availability`, { params });

export const getReservations    = ()     => api.get('/reservations');
export const getReservation     = (id)   => api.get(`/reservations/${id}`);
export const createReservation  = (data) => api.post('/reservations', data);
export const cancelReservation  = (id)   => api.patch(`/reservations/${id}/cancel`);

export const createStripeIntent = (data) => api.post('/payment/stripe/intent', data);
export const confirmStripe      = (data) => api.post('/payment/stripe/confirm', data);
export const createPaypalOrder  = (data) => api.post('/payment/paypal/create', data);
export const capturePaypal      = (data) => api.post('/payment/paypal/capture', data);
export const confirmOnsite = (data) => api.post('/payment/onsite/confirm', data);

export default api;

// Admin
export const getAdminStats        = ()      => api.get('/admin/stats');
export const getAdminHotels       = ()      => api.get('/admin/hotels');
export const createHotel          = (data)  => api.post('/admin/hotels', data);
export const updateHotel          = (id, data) => api.put(`/admin/hotels/${id}`, data);
export const deleteHotel          = (id)    => api.delete(`/admin/hotels/${id}`);
export const createRoom           = (data)  => api.post('/admin/rooms', data);
export const updateRoom           = (id, data) => api.put(`/admin/rooms/${id}`, data);
export const deleteRoom           = (id)    => api.delete(`/admin/rooms/${id}`);
export const getAdminReservations = ()      => api.get('/admin/reservations');
export const updateReservationStatus = (id, status) => api.put(`/admin/reservations/${id}`, { status });
export const getAdminUsers        = ()      => api.get('/admin/users');