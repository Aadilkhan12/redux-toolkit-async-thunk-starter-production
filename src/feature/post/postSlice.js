import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { fetchPosts, createPost, deletePost } from "../../services/postService";

/**
 * POST SLICE - Async Thunks
 * 
 * Async thunks are Redux Thunk functions that:
 * - Handle async API calls
 * - Automatically dispatch pending, fulfilled, rejected actions
 * - Support error handling and loading states
 */

// Fetch all posts from API
export const getPosts = createAsyncThunk(
    "posts/getPosts",
    async (_, { rejectWithValue }) => {
        try {
            const response = await fetchPosts();
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// Create a new post
export const createNewPost = createAsyncThunk(
    "posts/createNewPost",
    async (postData, { rejectWithValue }) => {
        try {
            const response = await createPost(postData);
            return response.data;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

// Delete a post by ID
export const removePost = createAsyncThunk(
    "posts/removePost",
    async (postId, { rejectWithValue }) => {
        try {
            await deletePost(postId);
            return postId;
        } catch (error) {
            return rejectWithValue(error.message);
        }
    }
);

/**
 * POST SLICE - State and Reducers
 * 
 * Slice structure:
 * - name: unique identifier for the slice
 * - initialState: starting state
 * - reducers: synchronous state updates
 * - extraReducers: handle async thunk actions
 */
const initialState = {
    posts: [],
    loading: false,
    error: null,
    currentPost: null,
};

const postSlice = createSlice({
    name: "posts",
    initialState,
    reducers: {
        // Synchronous actions
        clearError: (state) => {
            state.error = null;
        },
        setCurrentPost: (state, action) => {
            state.currentPost = action.payload;
        },
        clearCurrentPost: (state) => {
            state.currentPost = null;
        },
    },
    extraReducers: (builder) => {
        // Get Posts
        builder
            .addCase(getPosts.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(getPosts.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = action.payload;
            })
            .addCase(getPosts.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Create Post
            .addCase(createNewPost.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(createNewPost.fulfilled, (state, action) => {
                state.loading = false;
                state.posts.push(action.payload);
            })
            .addCase(createNewPost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            })
            // Delete Post
            .addCase(removePost.pending, (state) => {
                state.loading = true;
                state.error = null;
            })
            .addCase(removePost.fulfilled, (state, action) => {
                state.loading = false;
                state.posts = state.posts.filter(
                    (post) => post.id !== action.payload
                );
            })
            .addCase(removePost.rejected, (state, action) => {
                state.loading = false;
                state.error = action.payload;
            });
    },
});

export const { clearError, setCurrentPost, clearCurrentPost } = postSlice.actions;
export default postSlice.reducer;
