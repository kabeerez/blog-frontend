import ky from 'ky';

const baseUrl = 'http://localhost:5500/';
const prefix = 'api/v1';
const PUBLIC_PATHS = ['/auth/login', '/auth/register', '/auth/refresh'];

const api = ky.create({
    baseUrl,
    prefix,
    credentials: 'include',
    hooks: {
        beforeRequest: [
            ({ request }) => {
                const normalizedPath = new URL(request.url).pathname.replace(/\/+$/, '');
                const isPublic = PUBLIC_PATHS.some((path) => normalizedPath === `/${prefix}${path}`);
                if (isPublic) return;

                const token = localStorage.getItem('token');
                if (token) {
                    request.headers.set('Authorization', `Bearer ${token}`);
                }
            },
        ],
    },
});

export default api;
