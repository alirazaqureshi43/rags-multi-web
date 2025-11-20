import { getBackendUrl, normalizeDomain } from './domain.js';

const API_BASE_URL = getBackendUrl();

// Helper function to get auth token
const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

// Helper function to make API requests
const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  const domain = typeof window !== 'undefined' ? normalizeDomain(window.location.hostname) : 'localhost';
  const url = `${API_BASE_URL}${endpoint}`;

  try {
    const response = await fetch(url, {
      ...options,
      headers,
    });

    const data = await response.json();

    if (!response.ok) {
      throw new Error(data.message || 'API request failed');
    }

    return data;
  } catch (error) {
    console.error('API request error:', error);
    throw error;
  }
};

// Site API
export const siteApi = {
  getByDomain: async (domain) => {
    return apiRequest(`/api/sites/domain/${domain}`);
  },
  getAll: async () => {
    return apiRequest('/api/sites');
  },
  create: async (data) => {
    return apiRequest('/api/sites', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiRequest(`/api/sites/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiRequest(`/api/sites/${id}`, {
      method: 'DELETE',
    });
  },
};

// Page API
export const pageApi = {
  getAll: async (domain, published = false) => {
    const params = published ? '?published=true' : '';
    return apiRequest(`/api/pages${params}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/api/pages/slug/${slug}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getById: async (domain, id) => {
    return apiRequest(`/api/pages/${id}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  create: async (domain, data) => {
    return apiRequest('/api/pages', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/api/pages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/api/pages/${id}`, {
      method: 'DELETE',
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
};

// Post API
export const postApi = {
  getAll: async (domain, options = {}) => {
    const params = new URLSearchParams();
    if (options.published) params.append('published', 'true');
    if (options.category) params.append('category', options.category);
    if (options.limit) params.append('limit', options.limit);
    
    const queryString = params.toString();
    return apiRequest(`/api/posts${queryString ? `?${queryString}` : ''}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/api/posts/slug/${slug}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getById: async (domain, id) => {
    return apiRequest(`/api/posts/${id}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  create: async (domain, data) => {
    return apiRequest('/api/posts', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/api/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/api/posts/${id}`, {
      method: 'DELETE',
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
};

// Product API
export const productApi = {
  getAll: async (domain, options = {}) => {
    const params = new URLSearchParams();
    if (options.search) params.append('search', options.search);
    if (options.category) params.append('category', options.category);
    if (options.industry) params.append('industry', options.industry);
    if (options.featured) params.append('featured', 'true');
    if (options.limit) params.append('limit', options.limit);
    
    const queryString = params.toString();
    return apiRequest(`/api/products${queryString ? `?${queryString}` : ''}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/api/products/slug/${slug}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  getById: async (domain, id) => {
    return apiRequest(`/api/products/${id}`, {
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  create: async (domain, data) => {
    return apiRequest('/api/products', {
      method: 'POST',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/api/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/api/products/${id}`, {
      method: 'DELETE',
      headers: {
        'X-Tenant-Domain': domain,
      },
    });
  },
};

// Auth API
export const authApi = {
  login: async (email, password) => {
    const response = await apiRequest('/api/auth/login', {
      method: 'POST',
      body: JSON.stringify({ email, password }),
    });
    
    if (response.success && response.token) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
    }
    
    return response;
  },
  register: async (email, password, name, role) => {
    const response = await apiRequest('/api/auth/register', {
      method: 'POST',
      body: JSON.stringify({ email, password, name, role }),
    });
    
    if (response.success && response.token) {
      if (typeof window !== 'undefined') {
        localStorage.setItem('auth_token', response.token);
        localStorage.setItem('user', JSON.stringify(response.user));
      }
    }
    
    return response;
  },
  logout: () => {
    if (typeof window !== 'undefined') {
      localStorage.removeItem('auth_token');
      localStorage.removeItem('user');
    }
  },
  getCurrentUser: async () => {
    return apiRequest('/api/auth/me');
  },
  isAuthenticated: () => {
    if (typeof window !== 'undefined') {
      return !!localStorage.getItem('auth_token');
    }
    return false;
  },
  getUser: () => {
    if (typeof window !== 'undefined') {
      const userStr = localStorage.getItem('user');
      return userStr ? JSON.parse(userStr) : null;
    }
    return null;
  },
};

// SEO API
export const seoApi = {
  getByDomain: async (domain) => {
    return apiRequest(`/api/seo/domain/${domain}`);
  },
  update: async (domain, data) => {
    return apiRequest(`/api/seo/domain/${domain}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};
