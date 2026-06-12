import { useSelector } from 'react-redux';
import { Link } from 'react-router-dom';

const EmployeeProfile = () => {
  const { user } = useSelector((state) => state.auth);

  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col items-center pt-20 p-8">
      
      <div className="w-full max-w-2xl bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-purple-400 to-pink-400 bg-clip-text text-transparent">
              Employee Profile
            </h1>
            <p className="text-slate-400 mt-1">Your personal account information.</p>
          </div>
          
          <Link 
            to="/dashboard"
            className="bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl px-5 py-2.5 transition-colors"
          >
            ← Back
          </Link>
        </div>

        <div className="bg-slate-900/50 rounded-2xl p-8 border border-white/5 space-y-6">
          
          {/* Name Field */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-purple-500/20 rounded-full flex justify-center items-center">
                <span className="text-xl">👤</span>
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium mb-1">Full Name</p>
                <p className="text-lg text-slate-100 font-semibold">{user?.name || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Email Field */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between border-b border-white/5 pb-6">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-blue-500/20 rounded-full flex justify-center items-center">
                <span className="text-xl">📧</span>
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium mb-1">Email Address</p>
                <p className="text-lg text-slate-100 font-semibold">{user?.email || 'N/A'}</p>
              </div>
            </div>
          </div>

          {/* Role Field */}
          <div className="flex flex-col sm:flex-row sm:items-center justify-between">
            <div className="flex items-center gap-4">
              <div className="w-10 h-10 bg-emerald-500/20 rounded-full flex justify-center items-center">
                <span className="text-xl">🛡️</span>
              </div>
              <div>
                <p className="text-sm text-slate-400 font-medium mb-1">Assigned Role</p>
                <div className="inline-block bg-emerald-500/20 text-emerald-400 border border-emerald-500/30 px-4 py-1 rounded-full text-sm font-bold uppercase tracking-wider mt-1">
                  {user?.role || 'Guest'}
                </div>
              </div>
            </div>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default EmployeeProfile;
