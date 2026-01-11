/**
 * POST SERVICE - API Integration
 * 
 * Handles all API calls related to posts.
 * Demonstrates best practices for service layer organization.
 */

const API_BASE_URL = "https://jsonplaceholder.typicode.com";

/**
 * Fetch all posts from API
 * @returns {Promise} Posts data
 */
export const fetchPosts = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/posts`);

    if (!response.ok) {
      throw new Error(`API Error: ${response.status}`);
    }

    const data = await response.json();
    return {
      data: data,
      status: response.status,
      message: "Posts fetched successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 500
    };
  }
};

/**
 * Create a new post
 * @param {object} postData - Post data (title, body, userId)
 * @returns {Promise} Created post
 */
export const createPost = async (postData) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/posts`,
      {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
        },
        body: JSON.stringify(postData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to create post: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      data: data,
      status: response.status,
      message: "Post created successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};

/**
 * Delete a post by ID
 * @param {number} postId - Post ID
 * @returns {Promise} Deletion confirmation
 */
export const deletePost = async (postId) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/posts/${postId}`,
      {
        method: 'DELETE',
        headers: {
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
        }
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to delete post: ${response.statusText}`);
    }

    return {
      status: response.status,
      message: "Post deleted successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};

/**
 * Update a post
 * @param {number} postId - Post ID
 * @param {object} postData - Post data to update
 * @returns {Promise} Updated post
 */
export const updatePost = async (postId, postData) => {
  try {
    const response = await fetch(
      `${API_BASE_URL}/posts/${postId}`,
      {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
          'Authorization': `Bearer ${localStorage.getItem('authToken') || ''}`
        },
        body: JSON.stringify(postData)
      }
    );

    if (!response.ok) {
      throw new Error(`Failed to update post: ${response.statusText}`);
    }

    const data = await response.json();
    return {
      data: data,
      status: response.status,
      message: "Post updated successfully"
    };
  } catch (error) {
    throw {
      message: error.message,
      status: 400
    };
  }
};
