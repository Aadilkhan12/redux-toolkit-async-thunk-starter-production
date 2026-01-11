/**
 * USER SERVICE - API Integration
 * 
 * This file handles all API calls related to users.
 * Separating API logic from Redux keeps code modular and testable.
 * 
 * Production Best Practices:
 * - Use axios or fetch with proper error handling
 * - Add request/response interceptors
 * - Include proper headers and authentication
 * - Centralize API base URL
 */

const API_BASE_URL =  "https://jsonplaceholder.typicode.com";

/**
 * Fetch all users from API
 * @returns {Promise} Users data from API
 */
export const getUsers = async () => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/users`
    );

    if (!response.ok) {
      throw new Error(`API Error: ${response.status} ${response.statusText}`);
    }

    const data = await response.json();
    return {
      data: data,
      status: response.status,
      message: "Users fetched successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 500
    };
  }
};

/**
 * Update user by ID
 * @param {number} id - User ID
 * @param {object} userData - User data to update
 * @returns {Promise} Updated user data
 */
export const updateUser = async (id, userData) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/users/${id}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
        },
        body: JSON.stringify(userData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update user: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      data: data,
      status: response.status,
      message: "User updated successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};

/**
 * Delete user by ID
 * @param {number} id - User ID
 * @returns {Promise} Deletion confirmation
 */
export const deleteUser = async (id) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/users/${id}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete user: ${response.statusText}`);
    }

    return {
      status: response.status,
      message: "User deleted successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};
