import { Link } from 'react-router-dom';

const AccessDenied = () => {
  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col justify-center items-center p-8">
      
      <div className="w-full max-w-lg bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-10 shadow-2xl text-center">
        <div className="w-20 h-20 bg-red-500/20 rounded-full flex justify-center items-center mx-auto mb-6">
          <span className="text-4xl">🛑</span>
        </div>
        
        <h1 className="text-6xl font-black text-red-500 mb-2 drop-shadow-lg">
          403
        </h1>
        <h2 className="text-3xl font-bold mb-4 bg-gradient-to-r from-slate-100 to-slate-300 bg-clip-text text-transparent">
          Access Denied
        </h2>
        
        <p className="text-slate-400 text-lg mb-8 max-w-xs mx-auto leading-relaxed">
          You don't have permission to access this page.
        </p>
        
        <Link 
          to="/dashboard" 
          className="inline-block bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl px-8 py-3 transition-all active:scale-[0.98] shadow-lg shadow-blue-500/30"
        >
          Return to Dashboard
        </Link>
      </div>

    </div>
  );
};

export default AccessDenied;
