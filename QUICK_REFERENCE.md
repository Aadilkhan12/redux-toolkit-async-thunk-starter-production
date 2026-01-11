# Quick Reference - Redux Toolkit + Redux Thunk

## 🏗️ Project Structure

```
Feature-Based (Recommended)
├── feature/
│   ├── user/
│   │   ├── userSlice.js          (State + Reducers + Thunks)
│   │   └── userSelectors.js      (Optional: Memoized selectors)
│   ├── post/
│   │   └── postSlice.js
│   └── auth/
│       └── authSlice.js
├── services/
│   ├── getUser.js                (API calls)
│   ├── postService.js
│   └── authService.js
├── hooks/
│   └── useRedux.js               (Custom hooks)
├── components/                   (React components)
└── store.js                      (Store config)
```

---

## 📋 File Templates

### 1. Create Redux Slice (userSlice.js)

```javascript
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "../../services/getUser";

// Async Thunk
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

// Slice
const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  reducers: {
    // Sync actions
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
    removeUser: (state, action) => {
      state.users = state.users.filter(u => u.id !== action.payload);
    },
  },
  extraReducers: (builder) => {
    // Async thunk handling
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
        state.error = null;
      })
      .addCase(fetchUsers.fulfilled, (state, action) => {
        state.loading = false;
        state.users = action.payload;
      })
      .addCase(fetchUsers.rejected, (state, action) => {
        state.loading = false;
        state.error = action.payload;
      });
  },
});

export const { addUser, removeUser } = userSlice.actions;
export default userSlice.reducer;
```

### 2. Create Service (getUser.js)

```javascript
const API_BASE_URL = process.env.REACT_APP_API_URL || "http://localhost:3000/api";

export const getUsers = async () => {
  try {
    const response = await fetch(`${API_BASE_URL}/users`);
    if (!response.ok) throw new Error('API failed');
    return response.json();
  } catch (error) {
    throw error;
  }
};

export const updateUser = async (id, userData) => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'PUT',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(userData)
  });
  if (!response.ok) throw new Error('Update failed');
  return response.json();
};

export const deleteUser = async (id) => {
  const response = await fetch(`${API_BASE_URL}/users/${id}`, {
    method: 'DELETE'
  });
  if (!response.ok) throw new Error('Delete failed');
  return response.json();
};
```

### 3. Create Custom Hooks (hooks/useRedux.js)

```javascript
import { useSelector, useDispatch } from 'react-redux';
import { useCallback } from 'react';
import { fetchUsers, addUser, removeUser } from '../feature/user/userSlice';

// Selector Hook
export const useUsers = () => {
  return useSelector((state) => ({
    users: state.user.users,
    loading: state.user.loading,
    error: state.user.error,
  }));
};

// Action Hook
export const useUserActions = () => {
  const dispatch = useDispatch();
  return {
    fetchUsers: useCallback(() => dispatch(fetchUsers()), [dispatch]),
    addUser: useCallback((user) => dispatch(addUser(user)), [dispatch]),
    removeUser: useCallback((id) => dispatch(removeUser(id)), [dispatch]),
  };
};
```

### 4. Setup Store (store.js)

```javascript
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./feature/user/userSlice";
import postReducer from "./feature/post/postSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,
    post: postReducer,
  },
  devTools: process.env.NODE_ENV !== "production",
});
```

### 5. Setup Provider (main.jsx)

```javascript
import { Provider } from 'react-redux';
import { store } from './store.js';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

### 6. Use in Component

```javascript
import { useEffect } from 'react';
import { useUsers, useUserActions } from '../hooks/useRedux';

const UsersList = () => {
  const { users, loading, error } = useUsers();
  const { fetchUsers, addUser } = useUserActions();

  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <>
      {users.map(u => (
        <div key={u.id}>
          {u.name}
          <button onClick={() => addUser(u)}>Add</button>
        </div>
      ))}
    </>
  );
};

export default UsersList;
```

---

## 🔑 Key Imports

```javascript
// Redux Toolkit
import { createSlice, createAsyncThunk, configureStore } from '@reduxjs/toolkit';

// React Redux
import { useSelector, useDispatch, Provider } from 'react-redux';

// React
import { useEffect, useCallback } from 'react';
```

---

## 🎯 Redux Thunk Pattern

### Creating a Thunk

```javascript
export const fetchData = createAsyncThunk(
  "feature/fetchData",           // Action name
  async (params, { rejectWithValue }) => {
    try {
      const response = await apiCall(params);
      return response.data;      // .fulfilled payload
    } catch (error) {
      return rejectWithValue(error.message); // .rejected payload
    }
  }
);
```

### Handling Thunk in Reducer

```javascript
extraReducers: (builder) => {
  builder
    // Pending state
    .addCase(fetchData.pending, (state) => {
      state.loading = true;
      state.error = null;
    })
    // Success state
    .addCase(fetchData.fulfilled, (state, action) => {
      state.loading = false;
      state.data = action.payload;
    })
    // Error state
    .addCase(fetchData.rejected, (state, action) => {
      state.loading = false;
      state.error = action.payload;
    });
}
```

### Using Thunk in Component

```javascript
const { data, loading, error } = useSelector(state => state.feature);
const dispatch = useDispatch();

useEffect(() => {
  dispatch(fetchData(params));
}, [dispatch]);
```

---

## 📊 State Shapes

### User State
```javascript
{
  user: {
    users: [],
    loading: false,
    error: null,
    selectedUser: null,
    totalUsers: 0
  }
}
```

### Auth State
```javascript
{
  auth: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null
  }
}
```

### Post State
```javascript
{
  post: {
    posts: [],
    loading: false,
    error: null,
    currentPost: null
  }
}
```

---

## ✅ Common Operations

### Fetch Data
```javascript
useEffect(() => {
  dispatch(fetchUsers());
}, [dispatch]);
```

### Add Item (Sync)
```javascript
dispatch(addUser({ id: 1, name: 'John' }));
```

### Delete Item (Sync)
```javascript
dispatch(removeUser(userId));
```

### Update Item (Async)
```javascript
dispatch(updateUser({ id, userData }));
```

### Clear Error
```javascript
dispatch(clearError());
```

### Handle Loading
```javascript
{loading && <Spinner />}
{!loading && error && <Error message={error} />}
{!loading && !error && <Content />}
```

---

## 🚀 Performance Tips

### 1. Memoize Selectors
```javascript
import { useMemo } from 'react';

const selectedUsers = useMemo(
  () => users.filter(u => u.active),
  [users]
);
```

### 2. Use Callbacks
```javascript
const fetchUsers = useCallback(() => {
  dispatch(fetchUsers());
}, [dispatch]);
```

### 3. Normalize State
```javascript
// Instead of nested data
// Keep flat with IDs
{
  users: { 1: {...}, 2: {...} },
  userIds: [1, 2]
}
```

---

## 🐛 Debugging

### Redux DevTools
```javascript
// Store config includes DevTools automatically
store = configureStore({
  reducer: {...},
  devTools: true  // Enabled by default in dev
})
```

### Console Logging
```javascript
// Log state changes
extraReducers: (builder) => {
  builder.addCase(fetchUsers.fulfilled, (state, action) => {
    console.log('Fulfilled:', action.payload);
    state.users = action.payload;
  });
}
```

---

## 📝 Checklist

- [ ] Create slices with initialState, reducers, extraReducers
- [ ] Create thunks for async operations
- [ ] Create services for API calls
- [ ] Create custom hooks for component integration
- [ ] Register reducers in store
- [ ] Wrap app with Provider
- [ ] Use hooks in components
- [ ] Handle loading and error states
- [ ] Test thunks and reducers
- [ ] Add TypeScript types (optional)

---

## 🔗 Resources

- [Redux Toolkit Docs](https://redux-toolkit.js.org)
- [Redux Thunk](https://github.com/reduxjs/redux-thunk)
- [React Redux](https://react-redux.js.org)
- [Redux Style Guide](https://redux.js.org/style-guide/style-guide)
