# Redux Toolkit + Redux Thunk - Production Grade Architecture

## 📁 Project Structure Overview

```
src/
├── store.js                          # Redux Store Configuration
├── App.jsx                           # Main App Component
├── main.jsx                          # React Entry Point
├── feature/                          # Feature Slices (Redux)
│   ├── user/
│   │   └── userSlice.js             # User state, reducers, thunks
│   ├── post/
│   │   └── postSlice.js             # Post state, reducers, thunks
│   └── auth/
│       └── authSlice.js             # Auth state, reducers, thunks
├── services/                         # API Integration Layer
│   ├── getUser.js                   # User API calls
│   ├── postService.js               # Post API calls
│   └── authService.js               # Authentication API calls
├── hooks/                            # Custom Redux Hooks
│   └── useRedux.js                  # Selector & Action hooks
├── components/                       # React Components
│   ├── UsersList.jsx                # Example: Users component
│   └── AuthComponent.jsx            # Example: Auth component
└── assets/                           # Images, icons, etc.
```

---

## 🔑 Core Concepts

### 1. **Redux Store** (`store.js`)
- **Purpose**: Central state management container
- **What it does**: Combines all reducers and configures the store
- **Key Features**:
  - Automatic Redux Thunk middleware
  - DevTools integration
  - Serializable state checks
  - Immutability validation

```javascript
// Example: Accessing store in Provider
<Provider store={store}>
  <App />
</Provider>
```

---

### 2. **Redux Slices** (feature/*/slice.js)
A "slice" is a collection of reducer logic for a specific feature.

#### Structure:
```javascript
const slice = createSlice({
  name: "featureName",              // Unique name for actions
  initialState: { ... },            // Starting state shape
  reducers: { ... },                // Synchronous actions
  extraReducers: (builder) => { }   // Async thunk handling
});
```

#### Example: User Slice
- **State**: users[], loading, error
- **Sync Reducers**: addUser, removeUser, selectUser
- **Async Thunks**: fetchUsers, updateUser, deleteUser

---

### 3. **Redux Thunks** (Async Actions)
Thunks allow you to write async logic that dispatches actions.

#### How They Work:
```javascript
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",           // Action type
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;     // Fulfilled payload
    } catch (error) {
      return rejectWithValue(error.message); // Rejected payload
    }
  }
);

// Redux automatically creates 3 action types:
// 1. fetchUsers.pending   - When thunk starts
// 2. fetchUsers.fulfilled - When thunk succeeds
// 3. fetchUsers.rejected  - When thunk fails
```

#### Handling Thunks in Reducers:
```javascript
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
}
```

---

### 4. **Services Layer** (services/*.js)
Separates API logic from Redux logic.

#### Benefits:
- ✅ Reusable across components
- ✅ Easier to test
- ✅ Centralized error handling
- ✅ Easy to switch APIs

#### Example:
```javascript
// services/getUser.js
export const getUsers = async () => {
  const response = await fetch(`${API_BASE_URL}/users`);
  if (!response.ok) throw new Error('API Failed');
  return response.json();
};

// feature/user/userSlice.js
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
```

---

### 5. **Custom Hooks** (hooks/useRedux.js)
Encapsulates Redux logic in reusable hooks.

#### Benefits:
- ✅ Cleaner components
- ✅ Reusability
- ✅ Loose coupling with Redux
- ✅ Type-safe (in TypeScript)

#### Usage Example:
```javascript
// Instead of:
const users = useSelector(state => state.user.users);
const dispatch = useDispatch();
const handleFetch = () => dispatch(fetchUsers());

// Use:
const { users } = useUsers();
const { fetchUsers } = useUserActions();
const handleFetch = () => fetchUsers();
```

---

## 🚀 Complete Data Flow (Redux Thunk)

### User Fetching Flow:
```
1. Component renders
   ↓
2. useEffect() -> fetchUsers() (dispatch thunk)
   ↓
3. fetchUsers.pending action dispatched
   └─→ state.loading = true
   ↓
4. Service makes API call
   ↓
5a. API Success:
   fetchUsers.fulfilled action dispatched
   └─→ state.loading = false, state.users = data
   
5b. API Error:
   fetchUsers.rejected action dispatched
   └─→ state.loading = false, state.error = message
   ↓
6. Component re-renders with new state
```

### Code Example:
```javascript
// Component
const UsersList = () => {
  const { users, loading, error } = useUsers();
  const { fetchUsers } = useUserActions();

  useEffect(() => {
    fetchUsers();  // Step 2: Dispatch thunk
  }, []);

  if (loading) return <div>Loading...</div>;    // Step 3 & 5b
  if (error) return <div>Error: {error}</div>;  // Step 5b
  
  return (
    <ul>
      {users.map(u => <li key={u.id}>{u.name}</li>)}
    </ul>
  );
};
```

---

## 📝 File Descriptions

### `store.js`
**What**: Redux store configuration
**Contains**: Combined reducers, middleware config
**Used By**: App.jsx (wrapped with Provider)

### `feature/user/userSlice.js`
**What**: User feature state management
**Contains**: Initial state, sync/async reducers
**Exports**: Reducer, actions, thunks

### `services/getUser.js`
**What**: User API integration
**Contains**: API fetch, update, delete functions
**Used By**: userSlice thunks

### `hooks/useRedux.js`
**What**: Custom Redux hooks
**Contains**: Selector hooks, action hooks
**Used By**: React components

### `components/UsersList.jsx`
**What**: Example component using Redux
**Uses**: useUsers, useUserActions hooks
**Shows**: Data fetching, loading, error handling

---

## 🔄 Synchronous vs Asynchronous Reducers

### Synchronous Reducers (reducers)
- Instant state updates
- No side effects
- Examples: addUser, removeUser, clearError

```javascript
reducers: {
  addUser: (state, action) => {
    state.users.push(action.payload);
  }
}

// Usage:
dispatch(addUser({ id: 1, name: 'John' }));
```

### Asynchronous Reducers (extraReducers)
- Handle async API calls
- Update loading/error states
- Use thunks for side effects

```javascript
extraReducers: (builder) => {
  builder.addCase(fetchUsers.pending, (state) => {
    state.loading = true;
  });
}

// Usage:
dispatch(fetchUsers());
```

---

## 🎯 Best Practices

### ✅ DO:
- ✅ Keep state shape flat and normalized
- ✅ Handle loading and error states
- ✅ Use thunks for async operations
- ✅ Separate services from Redux
- ✅ Use custom hooks in components
- ✅ Always handle errors in thunks
- ✅ Keep reducers pure (no side effects)

### ❌ DON'T:
- ❌ Mutate state outside createSlice
- ❌ Call API directly in components
- ❌ Put business logic in components
- ❌ Create deeply nested state
- ❌ Mix async logic in reducers
- ❌ Forget error handling
- ❌ Use Redux for every piece of state

---

## 🧪 Testing Example

```javascript
// Example test for userSlice
import userReducer, { addUser, fetchUsers } from './userSlice';

describe('userSlice', () => {
  it('should add user', () => {
    const state = { users: [] };
    const newState = userReducer(state, addUser({ id: 1, name: 'John' }));
    expect(newState.users).toHaveLength(1);
  });

  it('should handle fetchUsers.pending', () => {
    const state = { loading: false };
    const newState = userReducer(state, fetchUsers.pending());
    expect(newState.loading).toBe(true);
  });
});
```

---

## 📦 Dependencies Included

```json
{
  "@reduxjs/toolkit": "^2.11.2",    // Redux + Immer + Thunk
  "react-redux": "^9.2.0",          // React bindings for Redux
  "react": "^19.2.0"                // React framework
}
```

### Redux Toolkit Includes:
- **Redux Core** - State management
- **Immer** - Immutable state updates
- **Redux Thunk** - Async actions (built-in!)

---

## 🚀 Next Steps to Extend

1. **Add TypeScript**: Define action types and state interfaces
2. **Add Selectors**: Create memoized selectors with reselect
3. **Add Middleware**: Logging, error tracking, analytics
4. **Add Persistence**: Redux-persist for localStorage
5. **Add Devtools**: Redux DevTools extension
6. **Add Testing**: Jest + Redux testing library
7. **Add Validation**: Input validation in reducers

---

## 📚 Learn More

- [Redux Toolkit Docs](https://redux-toolkit.js.org/)
- [Redux Thunk Docs](https://github.com/reduxjs/redux-thunk)
- [Redux Best Practices](https://redux.js.org/style-guide/style-guide)
