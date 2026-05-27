import { getSession } from 'next-auth/react';
import { toast } from 'react-toastify';

// Helper to build headers dynamically
const buildHeaders = async (
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  const session: any = await getSession();
  const jwtoken = session?.jwtToken;

  const headers: Record<string, string> = {
    'Content-Type': 'application/json',
  };

  // Conditionally add custom headers
  if (isAuthRequired !== null) headers['isAuthRequired'] = isAuthRequired;
  if (isCore !== null) headers['isCore'] = isCore;
  if (isIDP !== null) headers['isIDP'] = isIDP;

  // Add JWT if available
  if (jwtoken) headers['Authorization'] = `Bearer ${jwtoken}`;

  return headers;
};

// 🟢 GET: Fetch Data
export const fetchData = async (
  url: string,
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  try {
    const headers = await buildHeaders(isAuthRequired, isCore, isIDP);

    const response = await fetch(url, {
      method: 'GET',
      headers,
      credentials: 'include',
    });

    if (response.status === 403 || response.status === 401) {
      window.location.href = '/auth/login';
      return;
    }

    if (!response.ok) {
      const errorResponse = await response.json();
      throw new Error(errorResponse?.error || 'Unknown error');
    }

    return await response.json();
  } catch (error: any) {
    throw new Error('Error fetching data: ' + error.message);
  }
};

// 🟢 POST: JSON Data
export const postData = async (
  url: string,
  data: any,
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  try {
    const headers = await buildHeaders(isAuthRequired, isCore, isIDP);

    const response = await fetch(url, {
      method: 'POST',
      headers,
      credentials: 'include',
      body: JSON.stringify(data),
    });

    if (response.status === 403 || response.status === 401) {
      window.location.href = '/auth/login';
      return;
    }

    if (response.ok) {
      return await response.json();
    } else {
      const errorResponse = await response.json();
      throw new Error(errorResponse?.error || 'Unknown error');
    }
  } catch (error: any) {
    throw new Error('Error posting data: ' + error.message);
  }
};

// 🟢 POST: FormData
export const postFormData = async (
  url: string,
  data: FormData,
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  try {
    const session: any = await getSession();
    const jwtoken = session?.jwtToken;

    // Note: We must NOT include 'Content-Type' for FormData
    const headers: Record<string, string> = {};
    if (jwtoken) headers['Authorization'] = `Bearer ${jwtoken}`;
    if (isAuthRequired !== null) headers['isAuthRequired'] = isAuthRequired;
    if (isCore !== null) headers['isCore'] = isCore;
    if (isIDP !== null) headers['isIDP'] = isIDP;

    const response = await fetch(url, {
      method: 'POST',
      headers,
      credentials: 'include',
      body: data,
    });

    if (response.status === 403 || response.status === 401) {
      window.location.href = '/auth/login';
      return;
    }

    if (response.ok) {
      return await response.json();
    } else {
      const errorResponse = await response.json();
      throw new Error(errorResponse?.error || 'Unknown error');
    }
  } catch (error: any) {
    throw new Error('Error posting form data: ' + error.message);
  }
};

// 🟢 PUT: Update Data
export const putData = async (
  url: string,
  data: any,
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  try {
    const headers = await buildHeaders(isAuthRequired, isCore, isIDP);

    const response = await fetch(url, {
      method: 'PUT',
      headers,
      credentials: 'include',
      body: JSON.stringify(data),
    });

    if (response.status === 403 || response.status === 401) {
      window.location.href = '/auth/login';
      return;
    }

    if (response.ok) {
      return await response.json();
    } else {
      const errorResponse = await response.json();
      throw new Error(errorResponse?.error || 'Unknown error');
    }
  } catch (error: any) {
    throw new Error('Error updating data: ' + error.message);
  }
};

// 🟢 DELETE: Remove Data
export const deleteData = async (
  url: string,
  data: any,
  isAuthRequired: string | null = null,
  isCore: string | null = null,
  isIDP: string | null = null
) => {
  try {
    const headers = await buildHeaders(isAuthRequired, isCore, isIDP);

    const response = await fetch(url, {
      method: 'DELETE',
      headers,
      credentials: 'include',
      body: JSON.stringify(data),
    });

    if (response.status === 403 || response.status === 401) {
      window.location.href = '/auth/login';
      return;
    }

    if (response.ok) {
      return await response.json();
    } else {
      const errorResponse = await response.json();
      throw new Error(errorResponse?.error || 'Unknown error');
    }
  } catch (error: any) {
    throw new Error('Error deleting data: ' + error.message);
  }
};
