import { getAuthToken } from '@/app/Utils/auth';

const getAuthHeaders = (includeJson = true) => {
    const token = getAuthToken();

    if (!token) {
        throw new Error("Missing authentication token.");
    }

    return {
        ...(includeJson ? { 'Content-Type': 'application/json' } : {}),
        'X-Authorization': process.env.NEXT_PUBLIC_APIKEY || '',
        'Authorization': `Bearer ${token}`
    };
};

const parseResponse = async (response: Response) => {
    if (response.status === 204) {
        return null;
    }

    const contentType = response.headers.get('Content-Type') || response.headers.get('content-type') || '';
    if (contentType.includes('application/json')) {
        return response.json();
    }

    const text = await response.text();
    return text ? { message: text } : null;
};

const getErrorMessage = (payload: any, fallback: string) => {
    if (typeof payload === 'string' && payload.trim() !== '') {
        return payload;
    }

    if (typeof payload?.detail === 'string' && payload.detail.trim() !== '') {
        return payload.detail;
    }

    if (typeof payload?.message === 'string' && payload.message.trim() !== '') {
        return payload.message;
    }

    if (typeof payload?.error === 'string' && payload.error.trim() !== '') {
        return payload.error;
    }

    return fallback;
};

const serializeBody = (data: any, includeJson: boolean) => {
    if (!includeJson || data == null || typeof data === 'string' || data instanceof FormData) {
        return data;
    }

    return JSON.stringify(data);
};

export const fetchData = async (url: string) => {
    try {
        const response = await fetch(url, {
            method: 'GET',
            headers: getAuthHeaders(),
            credentials: 'include'
        });

        if (response.status == 401) {
            throw new Error("Unauthorized request.");
        }

        // Check if response is OK
        if (!response.ok) {
            const errorResponse = await parseResponse(response);
            throw new Error(getErrorMessage(errorResponse, `Request failed with status ${response.status}.`));
        }

        return await parseResponse(response);
    } catch (error: any) {
        throw new Error('Error fetching data: ' + error.message);
    }
};

export const postData = async (url: string, data: any) => {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: getAuthHeaders(),
            credentials: 'include',
            body: serializeBody(data, true),
        });
        if (response.ok) {
            return await parseResponse(response);
        } else {
            const errorResponse = await parseResponse(response);
            throw new Error(getErrorMessage(errorResponse, `Request failed with status ${response.status}.`));
        }
    } catch (error: any) {
        throw new Error('Error posting data: ' + error.message);
    }
};

export const postFormData = async (url: string, data: any) => {
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: getAuthHeaders(false),
            credentials: 'include',
            body: data,
        });
        if (response.ok) {
            return await parseResponse(response);
        } else {
            const errorResponse = await parseResponse(response);
            throw new Error(getErrorMessage(errorResponse, `Request failed with status ${response.status}.`));
        }
    } catch (error: any) {
        throw new Error('Error posting data: ' + error.message);
    }
};

export const putData = async (url: string, data: any) => {
    try {
        const response = await fetch(url, {
            method: 'PUT',
            headers: getAuthHeaders(),
            credentials: 'include',
            body: serializeBody(data, true),
        });

        if (response.ok) {
            return await parseResponse(response);
        } else {
            const errorResponse = await parseResponse(response);
            throw new Error(getErrorMessage(errorResponse, `Request failed with status ${response.status}.`));
        }
    } catch (error: any) {
        throw new Error('Error updating data: ' + error.message);
    }
};

export const deleteData = async (url: string, data: any) => {
    try {
        const response = await fetch(url, {
            method: 'DELETE',
            headers: getAuthHeaders(),
            credentials: 'include',
            body: data == null ? undefined : serializeBody(data, true),
        });

        if (response.ok) {
            return await parseResponse(response);
        } else {
            const errorResponse = await parseResponse(response);
            throw new Error(getErrorMessage(errorResponse, `Request failed with status ${response.status}.`));
        }
    } catch (error: any) {
        throw new Error('Error deleting data: ' + error.message);
    }
};
