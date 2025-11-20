/**
 * Client-side API wrapper that uses Next.js API routes as proxy
 */

const getAuthToken = () => {
  if (typeof window !== 'undefined') {
    return localStorage.getItem('auth_token');
  }
  return null;
};

const apiRequest = async (endpoint, options = {}) => {
  const token = getAuthToken();
  const headers = {
    'Content-Type': 'application/json',
    ...options.headers,
  };

  if (token) {
    headers['Authorization'] = `Bearer ${token}`;
  }

  try {
    // Use Next.js API route as proxy
    const response = await fetch(`/api/proxy${endpoint}`, {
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
    return apiRequest(`/sites/domain/${domain}`);
  },
  getAll: async () => {
    return apiRequest('/sites');
  },
  create: async (data) => {
    return apiRequest('/sites', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (id, data) => {
    return apiRequest(`/sites/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (id) => {
    return apiRequest(`/sites/${id}`, {
      method: 'DELETE',
    });
  },
};

// Page API
export const pageApi = {
  getAll: async (domain, published = false) => {
    const params = published ? '?published=true' : '';
    return apiRequest(`/pages${params}`);
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/pages/slug/${slug}`);
  },
  getById: async (domain, id) => {
    return apiRequest(`/pages/${id}`);
  },
  create: async (domain, data) => {
    return apiRequest('/pages', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/pages/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/pages/${id}`, {
      method: 'DELETE',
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
    return apiRequest(`/posts${queryString ? `?${queryString}` : ''}`);
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/posts/slug/${slug}`);
  },
  getById: async (domain, id) => {
    return apiRequest(`/posts/${id}`);
  },
  create: async (domain, data) => {
    return apiRequest('/posts', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/posts/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/posts/${id}`, {
      method: 'DELETE',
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
    return apiRequest(`/products${queryString ? `?${queryString}` : ''}`);
  },
  getBySlug: async (domain, slug) => {
    return apiRequest(`/products/slug/${slug}`);
  },
  getById: async (domain, id) => {
    return apiRequest(`/products/${id}`);
  },
  create: async (domain, data) => {
    return apiRequest('/products', {
      method: 'POST',
      body: JSON.stringify(data),
    });
  },
  update: async (domain, id, data) => {
    return apiRequest(`/products/${id}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
  delete: async (domain, id) => {
    return apiRequest(`/products/${id}`, {
      method: 'DELETE',
    });
  },
};

// Auth API
export const authApi = {
  login: async (email, password) => {
    const response = await apiRequest('/auth/login', {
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
    const response = await apiRequest('/auth/register', {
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
    return apiRequest('/auth/me');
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
    return apiRequest(`/seo/domain/${domain}`);
  },
  update: async (domain, data) => {
    return apiRequest(`/seo/domain/${domain}`, {
      method: 'PUT',
      body: JSON.stringify(data),
    });
  },
};

