/**
 * EXAMPLE COMPONENT - Authentication
 * 
 * Demonstrates:
 * - Login/Register flows
 * - Handling async operations
 * - Error handling UI
 * - Form state management
 */

import { useState } from 'react';
import { useAuth, useAuthActions } from '../hooks/useRedux';

const AuthComponent = () => {
  const { isAuthenticated, user, loading, error } = useAuth();
  const { login, logout, register } = useAuthActions();
  
  const [isLoginMode, setIsLoginMode] = useState(true);
  const [formData, setFormData] = useState({
    email: '',
    password: '',
    name: '',
  });

  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData(prev => ({
      ...prev,
      [name]: value
    }));
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    
    if (isLoginMode) {
      login({
        email: formData.email,
        password: formData.password,
      });
    } else {
      register(formData);
    }
  };

  if (isAuthenticated) {
    return (
      <div className="auth-container authenticated">
        <h2>Welcome, {user?.name || 'User'}</h2>
        <p>Email: {user?.email}</p>
        <button onClick={logout} disabled={loading}>
          {loading ? 'Logging out...' : 'Logout'}
        </button>
      </div>
    );
  }

  return (
    <div className="auth-container">
      <h2>{isLoginMode ? 'Login' : 'Register'}</h2>
      
      {error && <div className="error-message">{error}</div>}
      
      <form onSubmit={handleSubmit}>
        {!isLoginMode && (
          <div className="form-group">
            <label htmlFor="name">Name:</label>
            <input
              type="text"
              id="name"
              name="name"
              value={formData.name}
              onChange={handleInputChange}
              placeholder="Your name"
              required
            />
          </div>
        )}
        
        <div className="form-group">
          <label htmlFor="email">Email:</label>
          <input
            type="email"
            id="email"
            name="email"
            value={formData.email}
            onChange={handleInputChange}
            placeholder="your@email.com"
            required
          />
        </div>
        
        <div className="form-group">
          <label htmlFor="password">Password:</label>
          <input
            type="password"
            id="password"
            name="password"
            value={formData.password}
            onChange={handleInputChange}
            placeholder="Your password"
            required
          />
        </div>
        
        <button type="submit" disabled={loading}>
          {loading ? 'Processing...' : (isLoginMode ? 'Login' : 'Register')}
        </button>
      </form>
      
      <p className="toggle-mode">
        {isLoginMode ? "Don't have an account?" : 'Already have an account?'}
        <button 
          type="button" 
          onClick={() => setIsLoginMode(!isLoginMode)}
        >
          {isLoginMode ? 'Register' : 'Login'}
        </button>
      </p>
    </div>
  );
};

export default AuthComponent;
