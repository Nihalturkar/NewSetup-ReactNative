import axios from 'axios';

const http1 = axios.create({
    baseURL: 'https://getcody.ai/api/v1',
    timeout: 10000,
    headers: {
        'Content-Type': 'application/json',
        Accept: 'application/json',
    },
});

http1.interceptors.request.use(
    async config => {
        config.headers.Authorization = `Bearer EIdDWIbkgyIBjJ4uOyvGkxKy4ZtLu3V9XV14wFlL643b1400`;
      return config;
    },
    error => {
        return Promise.reject(error);
    },
);

export default http1;