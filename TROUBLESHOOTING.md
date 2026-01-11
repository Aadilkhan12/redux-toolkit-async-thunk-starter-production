# Troubleshooting & Common Issues

## 🔴 Common Errors & Solutions

### 1. "Cannot read property 'users' of undefined"

**Problem**: Trying to access state before it's initialized

```javascript
// ❌ Wrong
const users = state.user.users;  // If 'user' reducer not registered

// ✅ Correct
// Step 1: Register in store.js
const store = configureStore({
  reducer: {
    user: userReducer,  // Register it!
  }
});

// Step 2: Access correctly
const users = useSelector(state => state.user.users);
```

---

### 2. "Actions must be plain objects"

**Problem**: Trying to dispatch a thunk without Redux Thunk middleware

```javascript
// ✅ Redux Toolkit automatically includes Redux Thunk
// No extra setup needed!
const store = configureStore({
  reducer: { ... }  // Redux Thunk is built-in
});

// Usage
dispatch(fetchUsers());  // Works!
```

---

### 3. "Cannot mutate state directly"

**Problem**: Trying to mutate state outside of a reducer

```javascript
// ❌ Wrong - mutation outside reducer
const state = store.getState();
state.users.push(newUser);

// ✅ Correct - mutation inside reducer (Redux Toolkit handles it)
const userSlice = createSlice({
  reducers: {
    addUser: (state, action) => {
      state.users.push(action.payload);  // Looks like mutation, but Immer handles it
    }
  }
});
```

---

### 4. "Reducer returned undefined"

**Problem**: Not returning reducer from slice

```javascript
// ❌ Wrong
export default userSlice;  // Missing .reducer

// ✅ Correct
export default userSlice.reducer;  // Export the reducer!

// ✅ Or in store.js
reducer: {
  user: userReducer,  // Make sure it's the reducer
}
```

---

### 5. Async thunk not working

**Problem**: Thunk not dispatching or component not updating

```javascript
// ❌ Wrong - missing error handling
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    const response = await getUsers();  // What if this fails?
    return response.data;
  }
);

// ✅ Correct - with error handling
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async (_, { rejectWithValue }) => {
    try {
      const response = await getUsers();
      return response.data;
    } catch (error) {
      return rejectWithValue(error.message);  // Important!
    }
  }
);

// Make sure you handle the rejected case
extraReducers: (builder) => {
  builder.addCase(fetchUsers.rejected, (state, action) => {
    state.error = action.payload;  // Don't forget this!
  });
}
```

---

### 6. Component not re-rendering

**Problem**: State changed but component didn't update

```javascript
// ❌ Wrong - creating new object every time
const users = useSelector(state => {
  return {
    list: state.user.users,
    count: state.user.users.length
  };
});

// ✅ Correct - memoize or use custom hook
export const useUsers = () => {
  return useSelector(state => ({
    list: state.user.users,
    count: state.user.users.length,
  }));
};

// Or with useMemo
const users = useMemo(() => ({
  list: state.user.users,
  count: state.user.users.length,
}), [state.user.users]);
```

---

### 7. Loading state always true

**Problem**: Pending state never cleared

```javascript
// ❌ Wrong - only handling pending
extraReducers: (builder) => {
  builder.addCase(fetchUsers.pending, (state) => {
    state.loading = true;
  });
  // Missing fulfilled and rejected!
}

// ✅ Correct - handle all three states
extraReducers: (builder) => {
  builder
    .addCase(fetchUsers.pending, (state) => {
      state.loading = true;
    })
    .addCase(fetchUsers.fulfilled, (state) => {
      state.loading = false;  // Clear loading!
    })
    .addCase(fetchUsers.rejected, (state) => {
      state.loading = false;  // Clear loading on error too!
    });
}
```

---

## 🟡 Common Pitfalls

### 1. Directly mutating arrays/objects

```javascript
// ❌ Wrong
state.users = [];
state.users = state.users;  // No change detected

// ✅ Correct
state.users = [];  // New reference
state.users = [...state.users, newUser];  // New array

// Or in Redux Toolkit (Immer handles it)
state.users.push(newUser);  // Looks like mutation, works fine
```

---

### 2. Calling API in component instead of thunk

```javascript
// ❌ Wrong - side effect in component
const Component = () => {
  useEffect(() => {
    fetch('/api/users').then(data => setUsers(data));  // Wrong!
  }, []);
};

// ✅ Correct - side effect in thunk
export const fetchUsers = createAsyncThunk(
  "users/fetchUsers",
  async () => {
    return await getUsers();  // Right!
  }
);

const Component = () => {
  useEffect(() => {
    dispatch(fetchUsers());  // Dispatch thunk
  }, []);
};
```

---

### 3. Forgetting to export actions

```javascript
// ❌ Wrong - actions not exported
const userSlice = createSlice({
  reducers: {
    addUser: (state, action) => { ... }
  }
});

// ❌ Then trying to use it
dispatch(addUser(user));  // Error: addUser is undefined

// ✅ Correct - export actions
export const { addUser } = userSlice.actions;

dispatch(addUser(user));  // Works!
```

---

### 4. Complex state structure

```javascript
// ❌ Wrong - deeply nested
{
  user: {
    profile: {
      personal: {
        name: 'John'
      }
    }
  }
}

// ✅ Correct - flat structure
{
  user: { id: 1, name: 'John', email: 'john@example.com' }
}
```

---

### 5. Not handling thunk parameters

```javascript
// ❌ Wrong - ignoring parameters
export const updateUser = createAsyncThunk(
  "users/updateUser",
  async (_, { rejectWithValue }) => {  // Ignoring first param!
    const response = await updateUserAPI(data);  // What data?
  }
);

// ✅ Correct - accept parameters
export const updateUser = createAsyncThunk(
  "users/updateUser",
  async ({ id, data }, { rejectWithValue }) => {  // Accept params
    const response = await updateUserAPI(id, data);
    return response.data;
  }
);

// Usage
dispatch(updateUser({ id: 1, data: { name: 'Jane' } }));
```

---

## 🟢 Best Practices

### 1. Always handle errors

```javascript
.addCase(fetchUsers.rejected, (state, action) => {
  state.loading = false;
  state.error = action.payload;  // Store error message
})
```

---

### 2. Clear errors when retrying

```javascript
.addCase(fetchUsers.pending, (state) => {
  state.loading = true;
  state.error = null;  // Clear previous errors
})
```

---

### 3. Use custom hooks consistently

```javascript
// Good - encapsulates Redux logic
const { users, loading, error } = useUsers();
const { fetchUsers } = useUserActions();

// Not good - exposes Redux internals
const users = useSelector(state => state.user.users);
const dispatch = useDispatch();
```

---

### 4. Normalize related data

```javascript
// ❌ Bad - users with posts inside
{
  user: {
    1: {
      name: 'John',
      posts: [
        { id: 1, title: 'Post 1' },
        { id: 2, title: 'Post 2' }
      ]
    }
  }
}

// ✅ Good - separate slices
{
  user: {
    1: { name: 'John' }
  },
  post: {
    1: { id: 1, title: 'Post 1', userId: 1 },
    2: { id: 2, title: 'Post 2', userId: 1 }
  }
}
```

---

### 5. Test reducers and thunks

```javascript
// Test reducer
it('should add user', () => {
  const initialState = { users: [] };
  const action = addUser({ id: 1, name: 'John' });
  const newState = userReducer(initialState, action);
  expect(newState.users).toHaveLength(1);
});

// Test thunk
it('should handle fetchUsers', async () => {
  const action = await dispatch(fetchUsers());
  expect(action.payload).toBeDefined();
});
```

---

## 🔍 Debugging Techniques

### 1. Redux DevTools

```javascript
// Automatically enabled by Redux Toolkit
// Open browser DevTools → Redux tab
// Check:
// - Actions dispatched
// - State changes
// - Time-travel debugging
```

---

### 2. Console logging

```javascript
// In reducer
.addCase(fetchUsers.fulfilled, (state, action) => {
  console.log('Users fetched:', action.payload);
  state.users = action.payload;
})

// In component
const { users, loading, error } = useUsers();
useEffect(() => {
  console.log('Users state:', users);
}, [users]);
```

---

### 3. Check store structure

```javascript
// In component
import { useSelector } from 'react-redux';

const DebugComponent = () => {
  const state = useSelector(state => state);
  console.log('Full state:', state);
  return null;
};
```

---

## 📋 Checklist Before Deployment

- [ ] All async operations use thunks
- [ ] All errors are handled and displayed
- [ ] Loading states work correctly
- [ ] No direct API calls in components
- [ ] Redux DevTools disabled in production
- [ ] No console.log statements
- [ ] State is normalized (flat structure)
- [ ] Custom hooks used in components
- [ ] Tests pass for reducers/thunks
- [ ] No unused dependencies
- [ ] Environment variables configured
- [ ] Error messages user-friendly
