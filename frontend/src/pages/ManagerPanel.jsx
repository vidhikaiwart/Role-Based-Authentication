import { Link } from 'react-router-dom';

const ManagerPanel = () => {
  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col items-center pt-20 p-8">
      
      <div className="w-full max-w-3xl bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl">
        <div className="flex justify-between items-center mb-10 border-b border-white/10 pb-6">
          <div>
            <h1 className="text-4xl font-bold bg-gradient-to-r from-emerald-400 to-cyan-400 bg-clip-text text-transparent">
              Manager Panel
            </h1>
            <p className="text-slate-400 mt-1">Oversee your team and view reports.</p>
          </div>
          
          <Link 
            to="/dashboard"
            className="bg-slate-700 hover:bg-slate-600 text-white font-medium rounded-xl px-5 py-2.5 transition-colors"
          >
            ← Back to Dashboard
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          
          {/* Team Management Card */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-lg hover:shadow-cyan-500/10 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-cyan-500/20 rounded-full flex justify-center items-center mb-6">
              <span className="text-2xl">🤝</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-cyan-400 transition-colors">Team Management</h2>
            <p className="text-slate-400 text-sm">Organize schedules, track employee progress, and manage department tasks.</p>
          </div>

          {/* Reports Card */}
          <div className="bg-slate-900/60 border border-white/5 rounded-2xl p-8 hover:-translate-y-2 hover:shadow-lg hover:shadow-emerald-500/10 transition-all cursor-pointer group">
            <div className="w-12 h-12 bg-emerald-500/20 rounded-full flex justify-center items-center mb-6">
              <span className="text-2xl">📈</span>
            </div>
            <h2 className="text-xl font-bold text-slate-100 mb-2 group-hover:text-emerald-400 transition-colors">Reports</h2>
            <p className="text-slate-400 text-sm">Review weekly performance analytics, productivity metrics, and more.</p>
          </div>

        </div>
      </div>
      
    </div>
  );
};

export default ManagerPanel;
