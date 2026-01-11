import { useState } from 'react';
import './App.css';
import UsersList from './components/UsersList';
import AuthComponent from './components/AuthComponent';

/**
 * APP COMPONENT - Main Application
 * 
 * This demonstrates:
 * - Integrating multiple Redux-connected components
 * - Tab/section navigation
 * - Clean component composition
 */

function App() {
  const [activeTab, setActiveTab] = useState('users');

  return (
    <div className="app-container">
      <header className="app-header">
        <h1>📦 Redux Toolkit + Redux Thunk</h1>
        <p>Production-Grade State Management</p>
      </header>

      <nav className="app-nav">
        <button 
          className={activeTab === 'users' ? 'active' : ''}
          onClick={() => setActiveTab('users')}
        >
          Users
        </button>
        <button 
          className={activeTab === 'auth' ? 'active' : ''}
          onClick={() => setActiveTab('auth')}
        >
          Authentication
        </button>
        <button 
          className={activeTab === 'docs' ? 'active' : ''}
          onClick={() => setActiveTab('docs')}
        >
          Documentation
        </button>
      </nav>

      <main className="app-content">
        {activeTab === 'users' && (
          <section>
            <UsersList />
          </section>
        )}

        {activeTab === 'auth' && (
          <section>
            <AuthComponent />
          </section>
        )}

        {activeTab === 'docs' && (
          <section className="docs-section">
            <h2>📚 Project Structure</h2>
            <div className="docs-grid">
              <div className="doc-card">
                <h3>📁 store.js</h3>
                <p>Redux store configuration combining all reducers.</p>
                <code>configureStore with user, post, auth reducers</code>
              </div>

              <div className="doc-card">
                <h3>🎯 feature/*/Slice.js</h3>
                <p>Redux slices containing state, reducers, and thunks.</p>
                <code>userSlice, postSlice, authSlice</code>
              </div>

              <div className="doc-card">
                <h3>🔌 services/*.js</h3>
                <p>API integration layer for all HTTP requests.</p>
                <code>getUser.js, postService.js, authService.js</code>
              </div>

              <div className="doc-card">
                <h3>🪝 hooks/useRedux.js</h3>
                <p>Custom hooks for Redux selectors and actions.</p>
                <code>useUsers, useUserActions, useAuth, etc.</code>
              </div>

              <div className="doc-card">
                <h3>⚡ Redux Thunks</h3>
                <p>Async actions for side effects (API calls).</p>
                <code>fetchUsers, loginUser, getPosts, etc.</code>
              </div>

              <div className="doc-card">
                <h3>🎨 components/*.jsx</h3>
                <p>React components using custom Redux hooks.</p>
                <code>UsersList, AuthComponent, etc.</code>
              </div>
            </div>

            <h2>🔄 Data Flow</h2>
            <pre className="flow-diagram">{`
Component calls action
        ↓
useUserActions().fetchUsers()
        ↓
Dispatch thunk to Redux
        ↓
fetchUsers.pending action
└─→ state.loading = true
        ↓
Service makes API call
        ↓
✅ Success: fetchUsers.fulfilled
└─→ state.loading = false
└─→ state.users = data
        ↓
Component re-renders with new state
            `}</pre>

            <h2>💡 Key Features</h2>
            <ul>
              <li>✅ Async operations with Redux Thunk</li>
              <li>✅ Error handling in all thunks</li>
              <li>✅ Loading states for better UX</li>
              <li>✅ Separated concerns (services, slices, components)</li>
              <li>✅ Custom hooks for clean components</li>
              <li>✅ Production-ready structure</li>
              <li>✅ Easy to extend and maintain</li>
              <li>✅ Built-in DevTools support</li>
            </ul>

            <h2>📦 Installation</h2>
            <pre className="code-block">{`npm install @reduxjs/toolkit react-redux
npm run dev`}</pre>

            <h2>📖 Full Documentation</h2>
            <p>See <code>ARCHITECTURE.md</code> for detailed documentation.</p>
          </section>
        )}
      </main>

      <footer className="app-footer">
        <p>🚀 Redux Toolkit + Redux Thunk - Modern React State Management</p>
      </footer>
    </div>
  );
}

export default App;
