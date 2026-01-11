# Redux Toolkit + Redux Thunk - Complete Guide

## 📚 Table of Contents

1. [What is Redux?](#what-is-redux)
2. [Project Structure](#project-structure)
3. [Individual File Explanations](#individual-file-explanations)
4. [Redux Concepts](#redux-concepts)
5. [Redux Thunk Tutorial](#redux-thunk-tutorial)
6. [Complete Examples](#complete-examples)
7. [Best Practices](#best-practices)

---

## What is Redux?

Redux is a predictable state container for JavaScript applications. It helps manage application state in a centralized location.

### Why Redux?
- ✅ **Single Source of Truth** - One central store
- ✅ **Predictable State Changes** - Pure reducers
- ✅ **Debugging** - Time-travel debugging with DevTools
- ✅ **Performance** - Efficient state updates
- ✅ **Testing** - Easy to test pure functions

### Redux Flow:
```
Action → Reducer → Store → Component → Dispatch Action (cycle)
```

---

## Project Structure

```
redux/
├── src/
│   ├── store.js                    # Redux store configuration
│   ├── main.jsx                    # Entry point with Provider
│   ├── App.jsx                     # Main app component
│   │
│   ├── feature/                    # Redux slices (organized by feature)
│   │   ├── user/
│   │   │   └── userSlice.js       # User state + reducers + thunks
│   │   ├── post/
│   │   │   └── postSlice.js       # Post state + reducers + thunks
│   │   └── auth/
│   │       └── authSlice.js       # Auth state + reducers + thunks
│   │
│   ├── services/                   # API integration
│   │   ├── getUser.js             # User API calls
│   │   ├── postService.js         # Post API calls
│   │   └── authService.js         # Auth API calls
│   │
│   ├── hooks/                      # Custom Redux hooks
│   │   └── useRedux.js            # Selector & action hooks
│   │
│   ├── components/                 # React components
│   │   ├── UsersList.jsx          # Example: Users
│   │   └── AuthComponent.jsx      # Example: Auth
│   │
│   └── assets/                     # Images, styles
│
└── ARCHITECTURE.md                 # Architecture documentation
```

---

## Individual File Explanations

### 1. `store.js` - Redux Store Configuration

**Purpose**: Creates and configures the Redux store.

**What it Contains**:
- Store configuration
- Reducer registration
- Middleware setup
- DevTools integration

**Code Breakdown**:
```javascript
import { configureStore } from "@reduxjs/toolkit";
import userReducer from "./feature/user/userSlice";

export const store = configureStore({
  reducer: {
    user: userReducer,        // Register reducers
    // Other reducers...
  },
  devTools: process.env.NODE_ENV !== "production",
});
```

**How It's Used**:
```javascript
// In main.jsx
<Provider store={store}>
  <App />
</Provider>
```

---

### 2. `feature/user/userSlice.js` - User State Management

**Purpose**: Manages user state with synchronous and asynchronous reducers.

**Contains**:
- Initial state shape
- Synchronous reducers (addUser, removeUser)
- Async thunks (fetchUsers, updateUser, deleteUser)
- Extra reducers to handle thunk actions

**Code Structure**:
```javascript
// 1. Define async thunk
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",           // Unique action type
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;     // Success payload
    } catch (error) {
      return rejectWithValue(error.message); // Error payload
    }
  }
);

// 2. Create slice with reducers
const userSlice = createSlice({
  name: "users",
  initialState: { users: [], loading: false, error: null },
  
  reducers: {
    // Synchronous actions
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
  },
  
  extraReducers: (builder) => {
    // Handle async thunk actions
    builder.addCase(fetchUsers.pending, (state) => {
      state.loading = true;
    });
  },
});

export default userSlice.reducer;
```

---

### 3. `services/getUser.js` - API Integration

**Purpose**: Separates API logic from Redux logic.

**Benefits**:
- Reusable across components
- Easy to test
- Easy to switch APIs
- Centralized error handling

**Example**:
```javascript
export const getUsers = async () => {
  try {
    const response = await fetch(`${API_URL}/users`);
    if (!response.ok) throw new Error('API Failed');
    return response.json();
  } catch (error) {
    throw error;
  }
};
```

**Used In**:
```javascript
// In userSlice.js thunk
const response = await getUsers();  // Call service
return response.data;               // Return data
```

---

### 4. `hooks/useRedux.js` - Custom Hooks

**Purpose**: Encapsulates Redux logic for clean components.

**Two Types of Hooks**:

**A. Selector Hooks** - Get state:
```javascript
export const useUsers = () => {
  return useSelector((state) => ({
    users: state.user.users,
    loading: state.user.loading,
    error: state.user.error,
  }));
};
```

**B. Action Hooks** - Dispatch actions:
```javascript
export const useUserActions = () => {
  const dispatch = useDispatch();
  return {
    fetchUsers: () => dispatch(fetchUsers()),
    addUser: (user) => dispatch(addUser(user)),
  };
};
```

**Usage in Component**:
```javascript
const { users, loading } = useUsers();      // Get state
const { fetchUsers } = useUserActions();    // Get actions

useEffect(() => {
  fetchUsers();  // Dispatch action
}, []);
```

---

### 5. `components/UsersList.jsx` - Example Component

**Purpose**: Shows how to use Redux in a React component.

**Structure**:
```javascript
import { useUsers, useUserActions } from '../hooks/useRedux';

const UsersList = () => {
  // 1. Get state from custom hook
  const { users, loading, error } = useUsers();
  const { fetchUsers } = useUserActions();

  // 2. Fetch data on mount
  useEffect(() => {
    fetchUsers();
  }, []);

  // 3. Render based on state
  if (loading) return <div>Loading...</div>;
  if (error) return <div>Error: {error}</div>;

  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
};
```

---

### 6. `main.jsx` - App Entry Point

**Purpose**: Initializes React app with Redux Provider.

**Key Points**:
- Provider wraps entire app
- Makes Redux store available to all components
- All child components can use Redux hooks

```javascript
import { Provider } from 'react-redux';
import { store } from './store.js';

createRoot(document.getElementById('root')).render(
  <Provider store={store}>
    <App />
  </Provider>
);
```

---

## Redux Concepts

### A. Actions

Actions are plain objects describing what happened:
```javascript
// Manual action
const action = { type: 'users/addUser', payload: { id: 1, name: 'John' } };

// From Redux Toolkit (automatic)
dispatch(addUser({ id: 1, name: 'John' }));
```

### B. Reducers

Pure functions that return new state:
```javascript
// Pure reducer - NO side effects
const userReducer = (state = [], action) => {
  switch (action.type) {
    case 'ADD_USER':
      return [...state, action.payload];  // New array
    case 'REMOVE_USER':
      return state.filter(u => u.id !== action.payload);
    default:
      return state;
  }
};

// Redux Toolkit makes this easier:
const userSlice = createSlice({
  reducers: {
    addUser: (state, action) => {
      state.push(action.payload);  // Looks like mutation, but Immer handles it
    }
  }
});
```

### C. Async Thunks

Functions that dispatch actions:
```javascript
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;  // Dispatches .fulfilled
    } catch (error) {
      return rejectWithValue(error.message);  // Dispatches .rejected
    }
  }
);

// Automatically creates 3 action types:
// 1. fetchUsers.pending   - Dispatched when thunk starts
// 2. fetchUsers.fulfilled - Dispatched on success
// 3. fetchUsers.rejected  - Dispatched on error
```

### D. Selectors

Functions that extract state:
```javascript
// Direct selector
const users = useSelector(state => state.user.users);

// Custom hook (better)
export const useUsers = () => {
  return useSelector(state => ({
    users: state.user.users,
    loading: state.user.loading,
    error: state.user.error,
  }));
};
```

---

## Redux Thunk Tutorial

### What is Redux Thunk?

Redux Thunk is middleware that allows you to write action creators that return functions instead of objects.

**Without Thunk** ❌:
```javascript
// Can't do async in reducer
const action = { type: 'FETCH_USERS' };  // Can't call API
```

**With Thunk** ✅:
```javascript
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await fetch('/api/users');
    return response.json();
  }
);
```

### Thunk Flow

```
Component
   ↓ dispatch(fetchUsers())
   ↓
Thunk Function Runs
   ├─ Dispatch .pending action
   │  └─ State: loading = true
   ├─ Make API call
   │  ├─ Success → Dispatch .fulfilled action
   │  │           └─ State: loading = false, users = data
   │  └─ Error → Dispatch .rejected action
   │            └─ State: loading = false, error = message
   ↓
Component Re-renders
```

### Complete Example

```javascript
// 1. Define thunk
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

// 2. Handle in reducers
const userSlice = createSlice({
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(fetchUsers.pending, (state) => {
        state.loading = true;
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

// 3. Use in component
const UsersList = () => {
  const { users, loading, error } = useUsers();
  const { fetchUsers } = useUserActions();

  useEffect(() => {
    fetchUsers();
  }, []);

  return (
    <>
      {loading && <p>Loading...</p>}
      {error && <p>Error: {error}</p>}
      {users.map(u => <div key={u.id}>{u.name}</div>)}
    </>
  );
};
```

---

## Complete Examples

### Example 1: Fetching Data

```javascript
// userSlice.js
import { createSlice, createAsyncThunk } from "@reduxjs/toolkit";
import { getUsers } from "../../services/getUser";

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

const userSlice = createSlice({
  name: "users",
  initialState: {
    users: [],
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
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

export default userSlice.reducer;
```

### Example 2: Adding Data

```javascript
// Synchronous action
const userSlice = createSlice({
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);
    },
  },
});

// Usage
dispatch(addUser({ id: 4, name: 'Alice' }));
```

### Example 3: Authentication

```javascript
export const loginUser = createAsyncThunk(
  "auth/loginUser",
  async (credentials, { rejectWithValue }) => {
    try {
      const response = await loginAPI(credentials);
      localStorage.setItem('authToken', response.token);
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);
    }
  }
);

const authSlice = createSlice({
  initialState: {
    user: null,
    token: null,
    isAuthenticated: false,
    loading: false,
    error: null,
  },
  extraReducers: (builder) => {
    builder
      .addCase(loginUser.fulfilled, (state, action) => {
        state.user = action.payload.user;
        state.token = action.payload.token;
        state.isAuthenticated = true;
        state.loading = false;
      })
      .addCase(loginUser.rejected, (state, action) => {
        state.error = action.payload;
        state.loading = false;
      });
  },
});
```

---

## Best Practices

### 1. Keep State Normalized
```javascript
// ❌ Bad - nested
{ user: { address: { city: 'NY' } } }

// ✅ Good - flat
{ user: { id: 1, name: 'John' }, addresses: [{ id: 1, city: 'NY' }] }
```

### 2. Handle All States
```javascript
const state = {
  data: [],
  loading: false,     // ✅ Track loading
  error: null,        // ✅ Track errors
};
```

### 3. Use Thunks for Side Effects
```javascript
// ❌ Don't call API in reducer
reducers: {
  fetchUsers: (state) => {
    fetch('/api/users');  // Wrong!
  }
}

// ✅ Use thunk
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    return await fetch('/api/users');  // Correct!
  }
);
```

### 4. Error Handling
```javascript
// Always handle errors in thunks
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      // ...
    } catch (error) {
      return rejectWithValue(error.message);  // ✅ Error handling
    }
  }
);
```

### 5. Use Custom Hooks
```javascript
// ❌ Avoid
const users = useSelector(state => state.user.users);

// ✅ Prefer
const { users } = useUsers();
```

---

## Summary

- **Redux** = Centralized state management
- **Redux Toolkit** = Easier Redux with less boilerplate
- **Redux Thunk** = Handle async operations
- **Slices** = Organized state by feature
- **Services** = API calls in separate layer
- **Hooks** = Clean component integration

Happy coding! 🚀
