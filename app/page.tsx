"use client"
// pages/index.tsx
import { useState, useEffect } from 'react';

type User = {
  _id: string;
  name: string;
  email: string;
};

export default function Home() {
  const [users, setUsers] = useState<User[]>([]);
  const [newUser, setNewUser] = useState({ name: '', email: '' });

  // Fetch users from the API on page load
  useEffect(() => {
    async function fetchUsers() {
      const res = await fetch('/api/user');
      const data = await res.json();
      setUsers(data.users);
    }
    fetchUsers();
  }, []);

  // Handle adding a new user
  const handleAddUser = async (e: React.FormEvent) => {
    e.preventDefault();

    const res = await fetch('/api/user', {
      method: 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(newUser),
    });

    const data = await res.json();
    if (data.message) {
      // Update the list of users after adding a new one
      setUsers([...users, { ...newUser, _id: new Date().toISOString() }]);
      setNewUser({ name: '', email: '' }); // Clear form after submit
    }
  };

  return (
    <div>
      <h1>User List</h1>
      <ul>
        {users.map((user) => (
          <li key={user._id}>{user.name} - {user.email}</li>
        ))}
      </ul>

      <h2>Add New User</h2>
      <form onSubmit={handleAddUser}>
        <input
          type="text"
          placeholder="Name"
          value={newUser.name}
          onChange={(e) => setNewUser({ ...newUser, name: e.target.value })}
          required
        />
        <input
          type="email"
          placeholder="Email"
          value={newUser.email}
          onChange={(e) => setNewUser({ ...newUser, email: e.target.value })}
          required
        />
        <button type="submit">Add User</button>
      </form>
    </div>
  );
}
