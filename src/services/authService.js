/**
 * AUTH SERVICE - Authentication API Integration
 * 
 * Handles user authentication operations:
 * - Login
 * - Registration
 * - Logout
 * - Token management
 */

const API_BASE_URL =  "http://localhost:3000/api";

/**
 * Login user with credentials
 * @param {object} credentials - { email, password }
 * @returns {Promise} User data and authentication token
 */
export const loginAPI = async (credentials) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auth/login`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(credentials)
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Login failed');
    }

    const data = await response.json();
    return {
      data: {
        user: data.user,
        token: data.token,
      },
      status: response.status,
      message: "Login successful"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 401
    };
  }
};

/**
 * Register new user
 * @param {object} userData - { name, email, password }
 * @returns {Promise} User data and token
 */
export const registerAPI = async (userData) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/auth/register`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(userData)
      }
    );

    if (!response.ok) {
      const error = await response.json();
      throw new Error(error.message || 'Registration failed');
    }

    const data = await response.json();
    localStorage.setItem('authToken', data.token);
    
    return {
      data: {
        user: data.user,
        token: data.token,
      },
      status: response.status,
      message: "Registration successful"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};

/**
 * Logout user
 * @returns {Promise} Logout confirmation
 */
export const logoutAPI = async () => {
  try {
    const token = localStorage.getItem('authToken');
    
    const response = await fetch(
      `${API_BASE_URL}/auth/logout`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      throw new Error('Logout failed');
    }

    return {
      status: response.status,
      message: "Logout successful"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};

/**
 * Refresh authentication token
 * @returns {Promise} New authentication token
 */
export const refreshTokenAPI = async () => {
  try {
    const token = localStorage.getItem('authToken');
    
    const response = await fetch(
      `${API_BASE_URL}/auth/refresh`,
      {
        method: 'POST',
        headers: {
          'Authorization': `Bearer ${token}`
        }
      }
    );

    if (!response.ok) {
      throw new Error('Token refresh failed');
    }

    const data = await response.json();
    localStorage.setItem('authToken', data.token);
    
    return {
      data: data.token,
      status: response.status,
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 401
    };
  }
};
