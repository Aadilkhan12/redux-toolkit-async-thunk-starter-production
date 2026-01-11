/**
 * CUSTOM HOOKS - Redux Selectors
 * 
 * Custom hooks encapsulate Redux logic and make components cleaner.
 * This pattern prevents components from directly accessing store structure,
 * making refactoring easier.
 * 
 * Usage in components:
 * const { users, loading, error } = useUsers();
 */

import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { fetchUsers, addUser, removeUser, updateUser, deleteUser } from '../feature/user/userSlice';
import { getPosts, createNewPost, removePost } from '../feature/post/postSlice';
import { loginUser, logoutUser, registerUser } from '../feature/auth/authSlice';

/**
 * USER HOOKS
 */

// Selector hook for user state
export const useUsers = () => {
  return useSelector((state) => ({
    users: state.user.users,
    loading: state.user.loading,
    error: state.user.error,
    totalUsers: state.user.totalUsers,
    selectedUser: state.user.selectedUser,
  }));
};

// Action hook for user operations
export const useUserActions = () => {
  const dispatch = useDispatch();

  return {
    fetchUsers: useCallback(() => dispatch(fetchUsers()), [dispatch]),
    addUser: useCallback((user) => dispatch(addUser(user)), [dispatch]),
    removeUser: useCallback((id) => dispatch(removeUser(id)), [dispatch]),
    updateUser: useCallback((id, data) => dispatch(updateUser({ id, userData: data })), [dispatch]),
    deleteUser: useCallback((id) => dispatch(deleteUser(id)), [dispatch]),
  };
};

/**
 * POST HOOKS
 */

// Selector hook for post state
export const usePosts = () => {
  return useSelector((state) => ({
    posts: state.post.posts,
    loading: state.post.loading,
    error: state.post.error,
    currentPost: state.post.currentPost,
  }));
};

// Action hook for post operations
export const usePostActions = () => {
  const dispatch = useDispatch();

  return {
    getPosts: useCallback(() => dispatch(getPosts()), [dispatch]),
    createPost: useCallback((data) => dispatch(createNewPost(data)), [dispatch]),
    removePost: useCallback((id) => dispatch(removePost(id)), [dispatch]),
  };
};

/**
 * AUTH HOOKS
 */

// Selector hook for auth state
export const useAuth = () => {
  return useSelector((state) => ({
    user: state.auth.user,
    token: state.auth.token,
    isAuthenticated: state.auth.isAuthenticated,
    loading: state.auth.loading,
    error: state.auth.error,
  }));
};

// Action hook for auth operations
export const useAuthActions = () => {
  const dispatch = useDispatch();

  return {
    login: useCallback((credentials) => dispatch(loginUser(credentials)), [dispatch]),
    logout: useCallback(() => dispatch(logoutUser()), [dispatch]),
    register: useCallback((userData) => dispatch(registerUser(userData)), [dispatch]),
  };
};
