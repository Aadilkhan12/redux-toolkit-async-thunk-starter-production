/**
 * EXAMPLE COMPONENT - Users List
 * 
 * Demonstrates best practices:
 * - Using custom hooks instead of useSelector/useDispatch directly
 * - Proper error handling and loading states
 * - Separation of concerns
 * - Clean component structure
 */

import { useEffect } from 'react';
import { useUsers, useUserActions } from '../hooks/useRedux';

const UsersList = () => {
  const { users, loading, error } = useUsers();
  const { fetchUsers, deleteUser } = useUserActions();

  // Fetch users on component mount
  useEffect(() => {
    fetchUsers();
  }, [fetchUsers]);

  if (loading) {
    return <div className="loading">Loading users...</div>;
  }

  if (error) {
    return <div className="error">Error: {error}</div>;
  }

  return (
    <div className="users-container">
      <h2>Users List</h2>
      
      {users.length === 0 ? (
        <p>No users found.</p>
      ) : (
        <ul className="users-list">
          {users.map((user) => (
            <li key={user.id} className="user-item">
              <div>
                <h3>{user.name}</h3>
                <p>Email: {user.email}</p>
                <p>Phone: {user.phone}</p>
                <p>Website: {user.website}</p>
              </div>
              <button onClick={() => deleteUser(user.id)}>
                Delete
              </button>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
};

export default UsersList;
