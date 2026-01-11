import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers, updateUser as updateUserAPI, deleteUser as deleteUserAPI } from "../../services/getUser";

/**
 * USER SLICE - Async Thunks
 * 
 * Thunks are functions that dispatch actions and handle side effects.
 * They receive dispatch and getState as arguments.
 * Redux Thunk middleware automatically handles these.
 */

// Fetch all users
export const fetchUsers = createAsyncThunk(
    "users/fetchUsers",
    async (_, { rejectWithValue }) => {
        try {
            const response = await getUsers();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.response?.data?.message || "Failed to fetch users");
        }
    }
);

// Update user
export const updateUser = createAsyncThunk(
    "users/updateUser",
    async ({ id, userData }, { rejectWithValue }) => {
        try {
            const response = await updateUserAPI(id, userData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// Delete user
export const deleteUser = createAsyncThunk(
    "users/deleteUser",
    async (id, { rejectWithValue }) => {
        try {
            await deleteUserAPI(id);
            return id;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

/**
 * USER SLICE - Initial State and Reducers
 * 
 * initialState: Default state shape
 * reducers: Synchronous state mutations (non-async)
 * extraReducers: Handle async thunk actions with pending/fulfilled/rejected states
 */
const initialState = {
    users: [],
    loading: false,
    error: null,
    selectedUser: null,
    totalUsers: 0,
};

const userSlice = createSlice({
    name: "users",
    initialState,
    reducers: {
        // Synchronous actions - no async needed
        addUser: (state, action) => {
            state.users.push(action.payload);
            state.totalUsers += 1;
        },
        removeUser: (state, action) => {
            state.users = state.users.filter(user => user.id !== action.payload);
            state.totalUsers -= 1;
        },
        selectUser: (state, action) => {
            state.selectedUser = action.payload;
        },
        clearError: (state) => {
            state.error = null;
        },
        resetUsers: (state) => {
            state.users = [];
            state.loading = false;
            state.error = null;
            state.selectedUser = null;
        },
    },
    extraReducers: (builder) => { 
        // Fetch Users
        builder
            .addCase(fetchUsers.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(fetchUsers.fulfilled, (state, action) => {
                state.loading = false;
                state.users = action.payload;
                state.totalUsers = action.payload.length;
            })
            .addCase(fetchUsers.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Update User
            .addCase(updateUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(updateUser.fulfilled, (state, action) => {
                state.loading = false;
                const index = state.users.findIndex(u => u.id === action.payload.id);
                if (index !== -1) {
                    state.users[index] = action.payload;
                }
            })
            .addCase(updateUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Delete User
            .addCase(deleteUser.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(deleteUser.fulfilled, (state, action) => {
                state.loading = false;
                state.users = state.users.filter(u => u.id !== action.payload);
                state.totalUsers -= 1;
            })
            .addCase(deleteUser.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { addUser, removeUser, selectUser, clearError, resetUsers } = userSlice.actions;

export default userSlice.reducer;