import { useState, useEffect } from 'react';
import { useNavigate } from 'react-router-dom';
import { getCourses, getUsers, getEnrollments, saveUsers } from './data';

export default function AdminDashboard({ user, setUser }) {
  const [courses, setCourses] = useState([]);
  const [users, setUsers] = useState([]);
  const [enrollments, setEnrollments] = useState([]);
  const navigate = useNavigate();

  useEffect(() => {
    if (!user || user.role !== 'admin') {
      navigate('/');
      return;
    }
    setCourses(getCourses());
    setUsers(getUsers());
    setEnrollments(getEnrollments());
  }, [user, navigate]);

  const handleLogout = () => {
    setUser(null);
    navigate('/');
  };

  const deleteUser = (id) => {
    const updated = users.filter(u => u.id !== id);
    setUsers(updated);
    saveUsers(updated);
  };

  return (
    <div style={{ padding: '20px', maxWidth: '1200px', margin: '0 auto' }}>
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '30px' }}>
        <h1>Admin Dashboard</h1>
        <button onClick={handleLogout} style={{ padding: '10px 20px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
          Logout
        </button>
      </div>

      <div style={{ marginBottom: '30px' }}>
        <h2>Statistics</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(3, 1fr)', gap: '20px' }}>
          <div style={{ padding: '20px', background: '#e3f2fd', borderRadius: '8px' }}>
            <h3>{users.length}</h3>
            <p>Total Users</p>
          </div>
          <div style={{ padding: '20px', background: '#f3e5f5', borderRadius: '8px' }}>
            <h3>{courses.length}</h3>
            <p>Total Courses</p>
          </div>
          <div style={{ padding: '20px', background: '#e8f5e9', borderRadius: '8px' }}>
            <h3>{enrollments.length}</h3>
            <p>Total Enrollments</p>
          </div>
        </div>
      </div>

      <div>
        <h2>Manage Users</h2>
        <table style={{ width: '100%', borderCollapse: 'collapse' }}>
          <thead>
            <tr style={{ background: '#f5f5f5' }}>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Name</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Username</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Role</th>
              <th style={{ padding: '10px', textAlign: 'left', border: '1px solid #ddd' }}>Actions</th>
            </tr>
          </thead>
          <tbody>
            {users.map(u => (
              <tr key={u.id}>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.name}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.username}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>{u.role}</td>
                <td style={{ padding: '10px', border: '1px solid #ddd' }}>
                  <button onClick={() => deleteUser(u.id)} style={{ padding: '5px 10px', background: '#dc3545', color: 'white', border: 'none', borderRadius: '4px', cursor: 'pointer' }}>
                    Delete
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>
    </div>
  );
}
