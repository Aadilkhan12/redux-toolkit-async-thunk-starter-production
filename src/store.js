import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./feature/user/userSlice";
import postReducer from "./feature/post/postSlice";
import authReducer from "./feature/auth/authSlice";

/**
 * Redux Store Configuration
 * 
 * This is the central store that combines all reducers from different slices.
 * Redux Thunk middleware is automatically included by Redux Toolkit.
 * 
 * Production Features:
 * - DevTools integration for debugging
 * - Automatic thunk middleware
 * - Serializable state check enabled
 * - Immutability checks enabled
 */
export const store = configureStore({
    reducer: {
        user: userReducer,
        post: postReducer,
        auth: authReducer,
    },
    middleware: (getDefaultMiddleware) =>
        getDefaultMiddleware({
            serializableCheck: {
                // Ignore these action types if they contain non-serializable data
                ignoredActions: ["persist/PERSIST"],
            },
        }),
});