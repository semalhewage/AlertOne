const API_BASE_URL =
  import.meta.env.VITE_API_URL || "http://localhost:3000/api";

const getAuthToken = () => {
  return localStorage.getItem("token");
};

const buildHeaders = (includeAuth = true, customHeaders = {}) => {
  const headers = {
    "Content-Type": "application/json",
    ...customHeaders,
  };

  if (includeAuth) {
    const token = getAuthToken();
    if (token) {
      headers.Authorization = `Bearer ${token}`;
    }
  }

  return headers;
};

const handleResponse = async (response) => {
  if (!response.ok) {
    let errorMessage = "An error occurred";
    try {
      const error = await response.json();
      errorMessage = error.message || error.error || errorMessage;
    } catch {
      errorMessage = `HTTP ${response.status}: ${response.statusText}`;
    }
    throw new Error(errorMessage);
  }
  return response.json();
};

const fetchWithAuth = async (url, options = {}) => {
  const { includeAuth = true, ...fetchOptions } = options;
  const headers = buildHeaders(includeAuth, fetchOptions.headers);

  return fetch(url, {
    ...fetchOptions,
    headers,
  }).then(handleResponse);
};

export const api = {
  auth: {
    login: (credentials) =>
      fetchWithAuth(`${API_BASE_URL}/auth/login`, {
        method: "POST",
        body: JSON.stringify(credentials),
        includeAuth: false,
      }),
    register: (data) =>
      fetchWithAuth(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        body: JSON.stringify(data),
        includeAuth: false,
      }),
  },
  users: {
    getAll: () => fetchWithAuth(`${API_BASE_URL}/auth/users`),
    getById: (id) => fetchWithAuth(`${API_BASE_URL}/auth/users/${id}`),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/auth/register`, {
        method: "POST",
        body: JSON.stringify(data),
        includeAuth: false,
      }),
    update: (id, data) =>
      fetchWithAuth(`${API_BASE_URL}/auth/users/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      fetchWithAuth(`${API_BASE_URL}/auth/users/${id}`, {
        method: "DELETE",
      }),
  },

  vehicles: {
    getAll: () => fetchWithAuth(`${API_BASE_URL}/vehicles`),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/vehicles`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      fetchWithAuth(`${API_BASE_URL}/vehicles/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      fetchWithAuth(`${API_BASE_URL}/vehicles/${id}`, {
        method: "DELETE",
      }),
    updateMaintenance: (id, status) =>
      fetchWithAuth(`${API_BASE_URL}/vehicles/${id}/maintenance`, {
        method: "PATCH",
        body: JSON.stringify({ status }),
      }),
  },

  responders: {
    getAll: () => fetchWithAuth(`${API_BASE_URL}/responders`),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/responders`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      fetchWithAuth(`${API_BASE_URL}/responders/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      fetchWithAuth(`${API_BASE_URL}/responders/${id}`, {
        method: "DELETE",
      }),
  },

  services: {
    getAll: () => fetchWithAuth(`${API_BASE_URL}/services`),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/services`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    update: (id, data) =>
      fetchWithAuth(`${API_BASE_URL}/services/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    delete: (id) =>
      fetchWithAuth(`${API_BASE_URL}/services/${id}`, {
        method: "DELETE",
      }),
  },

  incidents: {
    getAll: () => fetchWithAuth(`${API_BASE_URL}/incidents`),
    getById: (id) => fetchWithAuth(`${API_BASE_URL}/incidents/${id}`),
    track: (id) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/track/${id}`, {
        includeAuth: false,
      }),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/incidents`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    // Public endpoint for citizen emergency reports (no auth required)
    report: (data) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/report`, {
        method: "POST",
        body: JSON.stringify(data),
        includeAuth: false,
      }),
    update: (id, data) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/${id}`, {
        method: "PUT",
        body: JSON.stringify(data),
      }),
    assignResponder: (id, responderId, vehicleId) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/${id}/assign`, {
        method: "POST",
        body: JSON.stringify({ responderId, vehicleId }),
      }),
    assignVehicle: (id, vehicleId) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/${id}/assign`, {
        method: "POST",
        body: JSON.stringify({ vehicleId }),
      }),
    delete: (id) =>
      fetchWithAuth(`${API_BASE_URL}/incidents/${id}`, {
        method: "DELETE",
      }),
  },

  messages: {
    getConversations: (userId) =>
      fetchWithAuth(`${API_BASE_URL}/messages/conversations/${userId}`),
    getMessages: (userId, otherUserId) =>
      fetchWithAuth(`${API_BASE_URL}/messages/${userId}/${otherUserId}`),
    sendMessage: (data) =>
      fetchWithAuth(`${API_BASE_URL}/messages/send`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    markAsRead: (messageId) =>
      fetchWithAuth(`${API_BASE_URL}/messages/${messageId}/read`, {
        method: "PUT",
      }),
    markConversationAsRead: (userId, otherUserId) =>
      fetchWithAuth(
        `${API_BASE_URL}/messages/${userId}/${otherUserId}/read-all`,
        {
          method: "PUT",
        },
      ),
    getUnreadCount: (userId) =>
      fetchWithAuth(`${API_BASE_URL}/messages/unread/${userId}`),
  },

  dashboard: {
    getStats: () => fetchWithAuth(`${API_BASE_URL}/dashboard/stats`),
    getAlerts: () => fetchWithAuth(`${API_BASE_URL}/dashboard/alerts`),
  },

  logs: {
    getAll: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.severity) queryParams.append("severity", params.severity);
      if (params.search) queryParams.append("search", params.search);
      if (params.limit) queryParams.append("limit", params.limit);
      if (params.page) queryParams.append("page", params.page);
      if (params.startDate) queryParams.append("startDate", params.startDate);
      if (params.endDate) queryParams.append("endDate", params.endDate);
      const queryString = queryParams.toString();
      return fetchWithAuth(
        `${API_BASE_URL}/logs${queryString ? `?${queryString}` : ""}`,
      );
    },
    getStats: () => fetchWithAuth(`${API_BASE_URL}/logs/stats`),
    create: (data) =>
      fetchWithAuth(`${API_BASE_URL}/logs`, {
        method: "POST",
        body: JSON.stringify(data),
      }),
    exportCSV: (params = {}) => {
      const queryParams = new URLSearchParams();
      if (params.severity) queryParams.append("severity", params.severity);
      if (params.startDate) queryParams.append("startDate", params.startDate);
      if (params.endDate) queryParams.append("endDate", params.endDate);
      const queryString = queryParams.toString();
      return `${API_BASE_URL}/logs/export${
        queryString ? `?${queryString}` : ""
      }`;
    },
  },
};
