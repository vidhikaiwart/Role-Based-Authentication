import { useSelector, useDispatch } from 'react-redux';
import { useNavigate } from 'react-router-dom';
import { logoutUser } from '../features/auth/authSlice';

const Dashboard = () => {
  const { user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const handleLogout = async () => {
    await dispatch(logoutUser()).unwrap();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col items-center pt-20 p-8">
      
      <div className="w-full max-w-2xl bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-between items-center mb-8 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-blue-400 to-emerald-400 bg-clip-text text-transparent">
              Dashboard
            </h1>
            <p className="text-slate-400 mt-1">Welcome back, {user?.name || user?.email || 'User'}!</p>
          </div>
          
          <button 
            onClick={handleLogout}
            className="bg-red-500/20 text-red-400 hover:bg-red-500 hover:text-white border border-red-500/50 font-semibold rounded-xl px-5 py-2.5 transition-all active:scale-[0.98]"
          >
            Logout
          </button>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
          
          {/* Profile Summary Card */}
          <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">Profile Summary</h2>
            <div className="space-y-3">
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Email</p>
                <p className="text-slate-300">{user?.email || 'N/A'}</p>
              </div>
              <div>
                <p className="text-xs text-slate-500 uppercase tracking-wider font-semibold">Role Access</p>
                <div className="inline-block mt-1 bg-blue-500/20 text-blue-300 border border-blue-500/30 px-3 py-1 rounded-full text-sm font-medium capitalize">
                  {user?.role || 'Guest'}
                </div>
              </div>
            </div>
          </div>

          {/* Quick Actions Card */}
          <div className="bg-slate-900/50 rounded-2xl p-6 border border-white/5">
            <h2 className="text-lg font-semibold text-slate-200 mb-4">Quick Actions</h2>
            <div className="space-y-3 flex flex-col">
              {user?.role === 'admin' && (
                <button onClick={() => navigate('/admin')} className="bg-slate-800 hover:bg-slate-700 text-left px-4 py-3 rounded-xl text-slate-300 transition-colors border border-white/5">
                  Go to Admin Panel →
                </button>
              )}
              {user?.role === 'manager' && (
                <button onClick={() => navigate('/manager')} className="bg-slate-800 hover:bg-slate-700 text-left px-4 py-3 rounded-xl text-slate-300 transition-colors border border-white/5">
                  Go to Manager Panel →
                </button>
              )}
              {user?.role === 'employee' && (
                <button onClick={() => navigate('/profile')} className="bg-slate-800 hover:bg-slate-700 text-left px-4 py-3 rounded-xl text-slate-300 transition-colors border border-white/5">
                  View My Profile →
                </button>
              )}
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default Dashboard;
