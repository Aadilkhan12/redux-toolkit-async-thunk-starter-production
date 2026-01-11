# 📊 Redux Toolkit + Redux Thunk - Visual Guides & Diagrams

**Diagrams ke through samjho - Text padhne se asaan!**

---

## 1️⃣ Redux Flow Diagram (High Level)

```
┌────────────────────────────────────────────────────────────┐
│                   REDUX ARCHITECTURE                       │
└────────────────────────────────────────────────────────────┘

                    ┌─────────────────┐
                    │   REDUX STORE   │  ← Central Data Bank
                    │  (Single Source │
                    │   of Truth)     │
                    └────────┬────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
            ┌───────▼──────┐  ┌───────▼──────┐
            │   Reducers   │  │  Middleware  │
            │  (Pure funcs)│  │  (e.g. Thunk)│
            └───────▲──────┘  └───────▲──────┘
                    │                 │
                    └────────┬────────┘
                             │
                    ┌────────▼────────┐
                    │   ACTIONS       │  ← Dispatch karo
                    │  (Plain objects)│
                    └────────▲────────┘
                             │
                    ┌────────┴────────┐
                    │                 │
            ┌───────▼──────┐  ┌───────▼──────┐
            │  Components  │  │  Middleware  │
            │  (UI Layer)  │  │  (Functions) │
            └──────────────┘  └──────────────┘
```

---

## 2️⃣ Redux Thunk Complete Flow

```
USER INTERACTION
        ↓
    ┌───────────────────────┐
    │ Button Click          │
    │ dispatch(fetchUsers)  │
    └───────┬───────────────┘
            ↓
    ┌───────────────────────┐
    │ REDUX THUNK STARTS    │
    │ (Async Function)      │
    └───────┬───────────────┘
            ↓
    ┌───────────────────────────────────────┐
    │ Step 1: Dispatch .pending             │
    │ State: loading = true, error = null   │
    │ UI: "Loading..."                      │
    └───────┬───────────────────────────────┘
            ↓
    ┌───────────────────────────────────────┐
    │ Step 2: API Call (await fetch)        │
    │ Service Layer mein likha hota hai     │
    └───────┬───────────────────────────────┘
            ↓
    ┌───────┴───────────────────────┐
    │       API Response            │
    └───┬──────────────────────────┬┘
        │                          │
    SUCCESS ✅              FAILED ❌
        │                          │
        ↓                          ↓
┌─────────────────┐        ┌──────────────────┐
│ .fulfilled      │        │ .rejected        │
│                 │        │                  │
│ State:          │        │ State:           │
│ loading = false │        │ loading = false  │
│ users = data    │        │ error = message  │
│                 │        │                  │
│ UI: List        │        │ UI: Error Msg    │
└────────┬────────┘        └────────┬─────────┘
         │                          │
         └──────────┬───────────────┘
                    ↓
        ┌──────────────────────┐
        │ COMPONENT RE-RENDER  │
        │ (useSelector detects)│
        └──────────┬───────────┘
                   ↓
        ┌──────────────────────┐
        │ USER SEES RESULT     │
        │ (UI updated)         │
        └──────────────────────┘
```

---

## 3️⃣ Project Files ka Relationship

```
┌─────────────────────────────────────────────────────────┐
│                      APP.JSX                            │
│           (Main Application Component)                  │
└──────────────────┬──────────────────────────────────────┘
                   │
                   ├─────→ ┌──────────────────┐
                   │       │  UsersList.jsx   │  (Component)
                   │       │  AuthComponent   │
                   │       └────────┬─────────┘
                   │                │
    ┌──────────────┴────────────────┼──────────────┐
    │                               │              │
    ▼                               ▼              │
┌──────────────┐            ┌────────────────┐   │
│  MAIN.JSX    │            │  useRedux Hook │   │
│ (Provider)   │            │  Custom Hook   │   │
└──────────────┘            │  - useUsers()  │   │
                            │  - useAuth()   │   │
                            └────────┬───────┘   │
                                     │            │
                                     ▼            │
                            ┌─────────────────┐  │
                            │   STORE.JS      │  │
                            │ Combines all    │  │
                            │ reducers        │  │
                            └────────┬────────┘  │
                                     │           │
                    ┌────────────────┼───────────┴──┐
                    │                │              │
                    ▼                ▼              ▼
          ┌──────────────────┐  ┌─────────────┐  ┌─────────────┐
          │ userSlice.js     │  │postSlice.js │  │authSlice.js │
          │ - State          │  │ - State     │  │ - State     │
          │ - Actions        │  │ - Actions   │  │ - Actions   │
          │ - Thunks         │  │ - Thunks    │  │ - Thunks    │
          └────────┬─────────┘  └──────┬──────┘  └──────┬──────┘
                   │                   │               │
                   │      ┌────────────┴───────────────┤
                   │      │                            │
                   ▼      ▼                            │
          ┌─────────────────────────┐                 │
          │   SERVICES LAYER        │                 │
          │                         │                 │
          │ - getUser.js            │                 │
          │ - postService.js        │                 │
          │ - authService.js        │                 │
          │                         │                 │
          │ (API Calls likhe hain)  │                 │
          └────────────┬────────────┘                 │
                       │                              │
                       │      ┌───────────────────────┘
                       │      │
                       ▼      ▼
          ┌────────────────────────────┐
          │   EXTERNAL API             │
          │   (jsonplaceholder, etc)   │
          │                            │
          │   GET /users               │
          │   GET /posts               │
          │   POST /auth/login         │
          └────────────────────────────┘
```

---

## 4️⃣ Redux Thunk States Explained

```
┌────────────────────────────────────────────────────────────┐
│           REDUX THUNK: 3 STATES MECHANISM                  │
└────────────────────────────────────────────────────────────┘

When you call dispatch(fetchUsers()):

╔═══════════════════════════════════════════════════════════╗
║ STATE 1: PENDING (API call shuru hua)                    ║
╚═══════════════════════════════════════════════════════════╝

Action: fetchUsers.pending
State Before:
  {
    users: [],
    loading: false,
    error: null
  }

Action Dispatched:
  dispatch({ type: 'users/fetchUsers/pending' })

State After:
  {
    users: [],           ← Unchanged
    loading: true,       ← CHANGED ✨ (API call chalu)
    error: null          ← Unchanged
  }

UI:
  <p>Loading...</p>  ← Dikhta hai


╔═══════════════════════════════════════════════════════════╗
║ STATE 2a: FULFILLED (API success) ✅                      ║
╚═══════════════════════════════════════════════════════════╝

Action: fetchUsers.fulfilled
Payload: [{ id: 1, name: 'John' }, { id: 2, name: 'Jane' }]

State Before:
  {
    users: [],
    loading: true,
    error: null
  }

Action Dispatched:
  dispatch({ 
    type: 'users/fetchUsers/fulfilled',
    payload: [...users from API]
  })

State After:
  {
    users: [{ id: 1, name: 'John' }, ...],  ← CHANGED ✨ (Data aa gya)
    loading: false,                         ← CHANGED ✨ (Done)
    error: null                             ← Unchanged
  }

UI:
  <ul>
    <li>John</li>
    <li>Jane</li>
  </ul>  ← Users dikhte hain


╔═══════════════════════════════════════════════════════════╗
║ STATE 2b: REJECTED (API failed) ❌                        ║
╚═══════════════════════════════════════════════════════════╝

Action: fetchUsers.rejected
Error: "Network error"

State Before:
  {
    users: [],
    loading: true,
    error: null
  }

Action Dispatched:
  dispatch({
    type: 'users/fetchUsers/rejected',
    payload: 'Network error'
  })

State After:
  {
    users: [],                    ← Unchanged
    loading: false,               ← CHANGED ✨ (Done)
    error: 'Network error'        ← CHANGED ✨ (Error stored)
  }

UI:
  <p>Error: Network error</p>  ← Error message dikhta hai
```

---

## 5️⃣ Component Rendering Flow

```
┌──────────────────────────────────────────────────────────┐
│         HOW COMPONENT KNOWS ABOUT STATE CHANGE           │
└──────────────────────────────────────────────────────────┘

Component:
┌─────────────────────────────────────────┐
│ const UsersList = () => {               │
│                                         │
│  // Step 1: Get state using hook        │
│  const { users, loading } = useUsers(); │  ← useSelector
│                                         │
│  // Step 2: Call thunk                  │
│  const { fetchUsers } = useUserActions()│  ← useDispatch
│                                         │
│  // Step 3: Call on mount               │
│  useEffect(() => {                      │
│    fetchUsers();  // ← dispatch(.pending)│
│  }, []);                                │
│                                         │
│  // Step 4: Return JSX based on state   │
│  return (                               │
│    <>                                   │
│      {loading && <p>Loading...</p>}     │ ← Re-renders
│      {users.map(u => <li>{u.name}</li>)}│   when loading
│    </>                                  │   changes!
│  );                                     │
│ }                                       │
└─────────────────────────────────────────┘

Redux Store mein change:
┌─────────────────────────────────────┐
│ loading = false → true              │  ← State changed!
│ (pending action)                    │
└─────────────────────────────────────┘
        ↓ (Notify)
useSelector Hook:
┌─────────────────────────────────────┐
│ "Hey! users state badal gaya!"      │
└─────────────────────────────────────┘
        ↓ (Trigger)
Component Re-render:
┌─────────────────────────────────────┐
│ UsersList() dobara call hota hai    │
│ useUsers() dobara call hota hai     │
│ naya loading value mil jata hai     │
└─────────────────────────────────────┘
        ↓ (Display)
UI Update:
┌─────────────────────────────────────┐
│ <p>Loading...</p> dikhta hai        │
└─────────────────────────────────────┘
```

---

## 6️⃣ Reducer Logic Samjho

```
┌────────────────────────────────────────────────────────────┐
│              REDUCER KA LOGIC SIMPLE TERMS MEIN           │
└────────────────────────────────────────────────────────────┘

Reducer = Function jo state ko update karta hai

Input:  Current State + Action
Output: New State

┌──────────────────────────────────────────────────────────┐
│ EXAMPLE: Add User                                        │
└──────────────────────────────────────────────────────────┘

Current State:
{
  users: [
    { id: 1, name: 'John' }
  ],
  loading: false,
  error: null
}

Action Dispatched:
{
  type: 'users/addUser',
  payload: { id: 2, name: 'Jane' }  ← Naya user
}

Reducer Logic:
addUser: (state, action) => {
  state.users.push(action.payload);  ← Add karo
}

New State:
{
  users: [
    { id: 1, name: 'John' },
    { id: 2, name: 'Jane' }  ← Added!
  ],
  loading: false,
  error: null
}

Component Re-renders → Jane dikhta hai!
```

---

## 7️⃣ Custom Hook Flow

```
┌───────────────────────────────────────────────────────────┐
│         CUSTOM HOOKS: SELECTOR + ACTION DISPATCHER       │
└───────────────────────────────────────────────────────────┘

// useRedux.js mein likha
export const useUsers = () => {
  return useSelector(state => ({  ← Redux store se data
    users: state.user.users,
    loading: state.user.loading,
    error: state.user.error,
  }));
};

export const useUserActions = () => {
  const dispatch = useDispatch();  ← Actions dispath karne ke liye
  return {
    fetchUsers: () => dispatch(fetchUsers()),
    addUser: (user) => dispatch(addUser(user)),
  };
};

// Component mein use karo
const UsersList = () => {
  const { users, loading } = useUsers();  ← Data lao
  const { fetchUsers } = useUserActions(); ← Action karo

  useEffect(() => {
    fetchUsers();  ← API call dispatch karo
  }, []);

  return <>...</>;  ← Render karo
};

Flow:
Component → useUsers() → useSelector → Redux Store → Data
Component → useUserActions() → dispatch → Redux Actions
```

---

## 8️⃣ Common Problems & Solutions

```
┌──────────────────────────────────────────────────────────┐
│           PROBLEM vs SOLUTION DIAGRAM                    │
└──────────────────────────────────────────────────────────┘

PROBLEM 1: API call component mein
┌──────────────────┐
│ useEffect(() => {│
│   fetch(...)  ← API call
│   setUsers()  ← Local state
│ })               │
└──────────────────┘
   ↓ PROBLEM: Doosre component ko data nahi milta

SOLUTION: Redux mein
┌──────────────────────┐
│ useEffect(() => {    │
│   dispatch(fetch...) │ ← Redux Thunk
│ })                   │
└──────────────────────┘
   ↓ SOLUTION: Sab component ko data mil jayega


PROBLEM 2: Error handle nahi
┌──────────────────┐
│ async () => {    │
│   getUsers()  ← Agar fail?
│   return data │
│ }               │
└──────────────────┘
   ↓ PROBLEM: Kya hoga agar fail ho?

SOLUTION: Try-catch
┌──────────────────────────┐
│ async (_, {reject..}) => │
│   try {                  │
│     return getUsers()    │
│   } catch (err) {        │
│     return reject(err)   │
│   }                      │
│ }                        │
└──────────────────────────┘
   ↓ SOLUTION: Error handle hoga!
```

---

## 9️⃣ Memory Aid (Yaad Rakhne ke liye)

```
┌────────────────────────────────────────────────────┐
│  Redux Toolkit Components (AAA Model)             │
└────────────────────────────────────────────────────┘

A = Actions (Kya karna hai?)
    - fetchUsers (API call)
    - addUser (Add karo)
    - deleteUser (Remove karo)

A = Async Thunk (API ke liye)
    - createAsyncThunk() se banate hain
    - 3 states: pending, fulfilled, rejected

A = Actions se State (Reducers update karte hain)
    - addCase() likhe hote hain
    - State ko change karte hain

---

┌────────────────────────────────────────────────────┐
│  3 States Yaad Rakhne ke Liye                     │
└────────────────────────────────────────────────────┘

🟡 PENDING  = Loading (API running)
🟢 FULFILLED = Success (Data mila)
🔴 REJECTED = Error (Failed)

---

┌────────────────────────────────────────────────────┐
│  Redux Toolkit + Thunk = SSS Model                │
└────────────────────────────────────────────────────┘

S = Slice (State + Actions + Reducers)
S = Service (API calls)
S = Selectors/Hooks (Custom hooks for components)
```

---

## 🔟 Side-by-Side Comparison

```
WITHOUT REDUX                  WITH REDUX TOOLKIT

Component 1 ────┐            Component 1
                 │                  ↓
Component 2 ──── setUsers    Hook (useUsers)
                 │                  ↓
Component 3 ────┘            Redux Store
                              (Central Data)
Props drilling               No props drilling
(Data pass karna padta)      (Hooks se le lo)

API call → Component         API call → Thunk
(Side effect in component)   (Side effect in Redux)
                            
Hard to manage               Easy to manage
(State in multiple places)   (Single source of truth)
```

---

## Summary Diagram

```
┌─────────────────────────────────────────────────────────┐
│                  COMPLETE PICTURE                      │
└─────────────────────────────────────────────────────────┘

USER ACTION
    ↓
COMPONENT (UsersList.jsx)
    ↓
CUSTOM HOOK (useUsers, useUserActions)
    ↓
DISPATCH ACTION (fetchUsers)
    ↓
REDUX THUNK (API call)
    ├─→ pending → loading = true
    ├─→ fulfilled → users = data
    └─→ rejected → error = message
    ↓
REDUCER (State update)
    ↓
REDUX STORE (Data stored)
    ↓
CUSTOM HOOK (useSelector detects change)
    ↓
COMPONENT RE-RENDER
    ↓
UI UPDATE
    ↓
USER SEES RESULT
```

---

**Ye diagrams har ek concept ko visual form mein samjhate hain!**

Aur bhi samajhna chahte ho? Dekho:
- EASY_LEARN.md - Simple explanation
- QUICK_REFERENCE.md - Code templates
- COMPLETE_GUIDE.md - Detailed guide
