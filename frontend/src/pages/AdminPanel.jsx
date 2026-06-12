import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { useSelector } from 'react-redux';
import api from '../services/api';

const AdminPanel = () => {
  const { user: currentUser } = useSelector((state) => state.auth);
  const [users, setUsers] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState('');
  
  // Inline edit state
  const [editingUserId, setEditingUserId] = useState(null);
  const [editingRole, setEditingRole] = useState('');

  const fetchUsers = async () => {
    try {
      setLoading(true);
      setError('');
      const response = await api.get('/users');
      setUsers(response.data);
    } catch (err) {
      console.error('Error fetching users:', err);
      setError(err.response?.data?.message || 'Failed to fetch users');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchUsers();
  }, []);

  const handleDelete = async (userId, userEmail) => {
    if (userId === currentUser?._id) {
      alert("You cannot delete yourself.");
      return;
    }
    
    if (window.confirm(`Are you sure you want to delete user ${userEmail}?`)) {
      try {
        await api.delete(`/users/${userId}`);
        setUsers(users.filter((u) => u._id !== userId));
      } catch (err) {
        console.error('Error deleting user:', err);
        alert(err.response?.data?.message || 'Failed to delete user');
      }
    }
  };

  const handleEditClick = (user) => {
    if (user._id === currentUser?._id) {
      alert("You cannot change your own role from this panel.");
      return;
    }
    setEditingUserId(user._id);
    setEditingRole(user.role);
  };

  const handleSaveRole = async (userId) => {
    try {
      await api.put(`/users/${userId}/role`, { role: editingRole });
      setUsers(users.map((u) => (u._id === userId ? { ...u, role: editingRole } : u)));
      setEditingUserId(null);
    } catch (err) {
      console.error('Error updating role:', err);
      alert(err.response?.data?.message || 'Failed to update user role');
    }
  };

  const handleCancelEdit = () => {
    setEditingUserId(null);
    setEditingRole('');
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col items-center pt-20 p-8">
      
      <div className="w-full max-w-4xl bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-red-400 to-orange-400 bg-clip-text text-transparent">
              Admin Panel
            </h1>
            <p className="text-slate-400 mt-1">Superuser controls and system management.</p>
          </div>
          
          <Link 
            to="/dashboard"
            className="bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl px-5 py-2.5 transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          
          {/* Manage Users Card */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-lg hover:shadow-red-500/10 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-red-500/20 rounded-full flex justify-center items-center mb-6">
              <span className="text-2xl">👥</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-red-400 transition-colors">Manage Users</h2>
            <p className="text-slate-400 text-sm">Create, edit, delete, or suspend user accounts across the system.</p>
          </div>

          {/* Manage Roles Card */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-lg hover:shadow-orange-500/10 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-orange-500/20 rounded-full flex justify-center items-center mb-6">
              <span className="text-2xl">🔑</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-orange-400 transition-colors">Manage Roles</h2>
            <p className="text-slate-400 text-sm">Assign specific permissions and system roles to different users.</p>
          </div>

          {/* Manage Reports Card */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-lg hover:shadow-yellow-500/10 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-yellow-500/20 rounded-full flex justify-center items-center mb-6">
              <span className="text-2xl">📊</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-yellow-400 transition-colors">Manage Reports</h2>
            <p className="text-slate-400 text-sm">View system logs, analytics, and generate administrative reports.</p>
          </div>

        </div>

        <div className="mt-12">
          <h2 className="text-2xl font-bold text-slate-100 mb-6 border-b border-white/10 pb-4">System Users Directory</h2>
          <div className="bg-slate-900/50 rounded-2xl border border-white/5 overflow-hidden">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="bg-slate-900/80 text-slate-400 text-sm uppercase tracking-wider">
                  <th className="p-4 font-semibold border-b border-white/5">User Email</th>
                  <th className="p-4 font-semibold border-b border-white/5">Assigned Role</th>
                  <th className="p-4 font-semibold border-b border-white/5 text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {loading && (
                  <tr>
                    <td colSpan="3" className="p-8 text-center text-slate-400">Loading users...</td>
                  </tr>
                )}
                {error && (
                  <tr>
                    <td colSpan="3" className="p-8 text-center text-red-400">{error}</td>
                  </tr>
                )}
                {!loading && !error && users.length === 0 && (
                  <tr>
                    <td colSpan="3" className="p-8 text-center text-slate-400">No users found.</td>
                  </tr>
                )}
                {!loading && !error && users.map((user) => {
                  const isEditing = editingUserId === user._id;
                  const isSelf = user._id === currentUser?._id;

                  return (
                    <tr key={user._id} className="hover:bg-slate-800/50 transition-colors">
                      <td className="p-4 text-slate-200">
                        {user.email} {isSelf && <span className="text-xs text-blue-400 ml-1 font-semibold">(You)</span>}
                      </td>
                      <td className="p-4">
                        {isEditing ? (
                          <select
                            value={editingRole}
                            onChange={(e) => setEditingRole(e.target.value)}
                            className="bg-slate-800 text-slate-100 border border-white/10 rounded-lg p-1 px-2 focus:outline-none focus:border-blue-500"
                          >
                            <option value="employee">employee</option>
                            <option value="manager">manager</option>
                            <option value="admin">admin</option>
                          </select>
                        ) : (
                          <span className={`inline-block px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wider
                            ${user.role === 'admin' ? 'bg-red-500/20 text-red-400 border border-red-500/30' : 
                              user.role === 'manager' ? 'bg-orange-500/20 text-orange-400 border border-orange-500/30' : 
                              'bg-purple-500/20 text-purple-400 border border-purple-500/30'}`}>
                            {user.role}
                          </span>
                        )}
                      </td>
                      <td className="p-4 text-right">
                        {isEditing ? (
                          <>
                            <button
                              onClick={() => handleSaveRole(user._id)}
                              className="text-sm text-green-400 hover:text-green-300 font-medium mr-4 transition-colors"
                            >
                              Save
                            </button>
                            <button
                              onClick={handleCancelEdit}
                              className="text-sm text-slate-400 hover:text-slate-300 font-medium transition-colors"
                            >
                              Cancel
                            </button>
                          </>
                        ) : (
                          <>
                            <button
                              onClick={() => handleEditClick(user)}
                              disabled={isSelf}
                              className={`text-sm font-medium mr-4 transition-colors ${
                                isSelf ? 'text-slate-600 cursor-not-allowed' : 'text-blue-400 hover:text-blue-300'
                              }`}
                            >
                              Edit
                            </button>
                            <button
                              onClick={() => handleDelete(user._id, user.email)}
                              disabled={isSelf}
                              className={`text-sm font-medium transition-colors ${
                                isSelf ? 'text-slate-600 cursor-not-allowed' : 'text-red-400 hover:text-red-300'
                              }`}
                            >
                              Delete
                            </button>
                          </>
                        )}
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
      
    </div>
  );
};

export default AdminPanel;

