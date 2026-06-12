import { useState } from 'react';
import { Link, useNavigate } from 'react-router-dom';
import { useDispatch } from 'react-redux';
import api from '../services/api';
import { ROLES } from '../utils/roles';
import { loginUser } from '../features/auth/authSlice';

const Register = () => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    password: '',
    confirmPassword: '',
    role: ROLES.EMPLOYEE,
  });

  const { name, email, password, confirmPassword, role } = formData;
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
    if(password !== confirmPassword) {
        alert("Passwords do not match!");
        return;
    }
    
    try {
      // 1. Register the user via the backend
      await api.post('/auth/register', { name, email, password, role });
      
      // 2. Automatically log them in with the new credentials
      await dispatch(loginUser({ email, password })).unwrap();
      
      // 3. Redirect straight to the dashboard
      navigate('/dashboard');
    } catch (err) {
      const message = err.response?.data?.message || err || "Registration failed!";
      alert(message);
    }
  };

  return (
    <div className="min-h-screen bg-slate-900 bg-radial-gradient text-slate-50 flex flex-col justify-center items-center p-4">
      <div className="w-full max-w-sm bg-slate-800/70 backdrop-blur-xl border border-white/10 rounded-3xl p-6 sm:p-8 shadow-2xl transition-all hover:-translate-y-1 hover:shadow-blue-500/10">
        
        <div className="text-center mb-6">
          <h1 className="text-3xl font-bold mb-1 bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            Create Account
          </h1>
          <p className="text-slate-400 text-xs">Sign up to get started</p>
        </div>

        <form className="flex flex-col gap-3" onSubmit={onSubmit}>
          
          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-200" htmlFor="name">Full Name</label>
            <input
              type="text"
              className="bg-slate-900/60 border border-white/10 rounded-lg p-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="name"
              name="name"
              value={name}
              placeholder="Enter your name"
              onChange={onChange}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-200" htmlFor="email">Email Address</label>
            <input
              type="email"
              className="bg-slate-900/60 border border-white/10 rounded-lg p-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="email"
              name="email"
              value={email}
              placeholder="Enter your email"
              onChange={onChange}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-200" htmlFor="password">Password</label>
            <input
              type="password"
              className="bg-slate-900/60 border border-white/10 rounded-lg p-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="password"
              name="password"
              value={password}
              placeholder="Create a password"
              onChange={onChange}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-200" htmlFor="confirmPassword">Confirm</label>
            <input
              type="password"
              className="bg-slate-900/60 border border-white/10 rounded-lg p-2 text-sm text-slate-100 placeholder-slate-500 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all"
              id="confirmPassword"
              name="confirmPassword"
              value={confirmPassword}
              placeholder="Confirm your password"
              onChange={onChange}
              required
            />
          </div>

          <div className="flex flex-col gap-1">
            <label className="text-xs font-medium text-slate-200" htmlFor="role">Role</label>
            <select
              className="bg-slate-900/60 border border-white/10 rounded-lg p-2 text-sm text-slate-100 focus:outline-none focus:border-blue-500 focus:ring-2 focus:ring-blue-500/50 transition-all appearance-none"
              id="role"
              name="role"
              value={role}
              onChange={onChange}
              required
            >
              <option value={ROLES.EMPLOYEE} className="bg-slate-800">Employee</option>
              <option value={ROLES.MANAGER} className="bg-slate-800">Manager</option>
              <option value={ROLES.ADMIN} className="bg-slate-800">Admin</option>
            </select>
          </div>

          <button 
            type="submit" 
            className="mt-2 bg-blue-600 hover:bg-blue-500 text-white text-sm font-semibold rounded-lg p-2.5 transition-all active:scale-[0.98] shadow-lg shadow-blue-500/30"
          >
            Register
          </button>
        </form>

        <div className="text-center mt-6 text-slate-400 text-xs">
          <p>Already have an account? <Link to="/login" className="text-blue-400 hover:text-purple-400 font-medium transition-colors">Sign in here</Link></p>
        </div>
      </div>
    </div>
  );
};

export default Register;
