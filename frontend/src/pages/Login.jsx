import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import { loginUser } from '../features/auth/authSlice';

const Login = () => {
  const [formData, setFormData] = useState({
    email: '',
    password: '',
  });

  const { email, password } = formData;
  const dispatch = useDispatch();
  const navigate = useNavigate();

  const onChange = (e) => {
    setFormData((prevState) => ({
      ...prevState,
      [e.target.name]: e.target.value,
    }));
  };

  const onSubmit = async (e) => {
    e.preventDefault();
    
    try {
      await dispatch(loginUser({ email, password })).unwrap();
      navigate('/dashboard');
    } catch (err) {
      alert(err || "Invalid email or password!");
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col justify-center items-center p-4 sm:p-8">
      <div className="w-full max-w-md bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-8 sm:p-10 shadow-2xl transition-all hover:-translate-y-1 hover:shadow-blue-500/10">
        
        <div className="text-center mb-10">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Welcome Back
          </h1>
          <p className="text-slate-400 text-sm">Log in to your account to continue</p>
        </div>

        <form className="flex flex-col gap-6" onSubmit={onSubmit}>
          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="email">Email Address</label>
            <input
              type="email"
              className="bg-slate-900/60 border border-white/10 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={onChange}
              required
            />
          </div>

          <div className="flex flex-col gap-2">
            <label className="text-sm font-medium text-slate-200" htmlFor="password">Password</label>
            <input
              type="password"
              className="bg-slate-900/60 border border-white/10 rounded-xl p-3 text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="password"
              name="password"
              value={password}
              placeholder="Enter your password"
              onChange={onChange}
              required
            />
          </div>

          <button 
            type="submit" 
            className="mt-4 bg-blue-600 hover:bg-blue-500 text-white font-semibold rounded-xl p-3.5 transition-all active:scale-[0.98] shadow-lg shadow-blue-500/30"
          >
            Sign In
          </button>
        </form>

        <div className="text-center mt-8 text-slate-400 text-sm">
          <p>Don't have an account? <Link to="/register" className="text-blue-400 hover:text-purple-400 font-medium transition-colors">Register here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Login;
