import ky from 'ky';

const baseUrl = 'http://localhost:5500/';
const prefix = 'api/v1'
const api = ky.create({
    baseUrl,
    prefix, 
    credentials: 'include'
});

export default api;
