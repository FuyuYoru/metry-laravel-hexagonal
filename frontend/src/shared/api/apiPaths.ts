
export const baseUrl = process.env.REACT_APP_API_URL;

export const AuthPaths = {
    LOGIN: '/api/login',
    LOGOUT: '/api/logout',
};

export const UserPaths = {
    CURRENT: '/api/users/me',
    LIST: '/api/users',
    CREATE: '/api/users/create',
    SHOW: (id: number | string) => `/api/users/${id}`,
    UPDATE: (id: number | string) => `/api/users/${id}`,
};

export const WorkPaths = {
    LIST: '/api/works',
    CREATE: '/api/works/create',
    SHOW: (id: number | string) => `/api/works/${id}`,
    UPDATE: (id: number | string) => `/api/works/${id}`,
    DELETE: (id: number | string) => `/api/works/${id}`,
};

export const ApartmentPaths = {
    LIST: '/api/apartments',
    CREATE: '/api/apartments/create',
    SHOW: (id: number | string) => `/api/apartments/${id}`,
    UPDATE: (id: number | string) => `/api/apartments/${id}`,
    DELETE: (id: number | string) => `/api/apartments/${id}`,
    WORKS_LIST: `/api/apartments/works`,
    WORKS_CREATE: `/api/apartments/works/create`,
    WORKS_SHOW: (workId: number | string) =>
        `/api/apartments/works/${workId}`,
    WORKS_UPDATE: (workId: number | string) =>
        `/api/apartments/works/${workId}`,
    WORKS_DELETE: (workId: number | string) =>
        `/api/apartments/works/${workId}`,
};
