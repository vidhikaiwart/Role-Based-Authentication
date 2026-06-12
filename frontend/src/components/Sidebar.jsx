import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useSelector, useDispatch } from 'react-redux';
import { clearCredentials } from '../features/auth/authSlice';
import { ROLES } from '../utils/roles';

// Custom SVG Icons
const Icons = {
  Dashboard: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 12l2-2m0 0l7-7 7 7M5 10v10a1 1 0 001 1h3m10-11l2 2m-2-2v10a1 1 0 01-1 1h-3m-6 0a1 1 0 001-1v-4a1 1 0 011-1h2a1 1 0 011 1v4a1 1 0 001 1m-6 0h6"></path></svg>,
  Users: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M12 4.354a4 4 0 110 5.292M15 21H3v-1a6 6 0 0112 0v1zm0 0h6v-1a6 6 0 00-9-5.197M13 7a4 4 0 11-8 0 4 4 0 018 0z"></path></svg>,
  Roles: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 12l2 2 4-4m5.618-4.016A11.955 11.955 0 0112 2.944a11.955 11.955 0 01-8.618 3.04A12.02 12.02 0 003 9c0 5.591 3.824 10.29 9 11.622 5.176-1.332 9-6.03 9-11.622 0-1.042-.133-2.052-.382-3.016z"></path></svg>,
  Reports: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M9 17v-2m3 2v-4m3 4v-6m2 10H7a2 2 0 01-2-2V5a2 2 0 012-2h5.586a1 1 0 01.707.293l5.414 5.414a1 1 0 01.293.707V19a2 2 0 01-2 2z"></path></svg>,
  Settings: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M10.325 4.317c.426-1.756 2.924-1.756 3.35 0a1.724 1.724 0 002.573 1.066c1.543-.94 3.31.826 2.37 2.37a1.724 1.724 0 001.065 2.572c1.756.426 1.756 2.924 0 3.35a1.724 1.724 0 00-1.066 2.573c.94 1.543-.826 3.31-2.37 2.37a1.724 1.724 0 00-2.572 1.065c-.426 1.756-2.924 1.756-3.35 0a1.724 1.724 0 00-2.573-1.066c-1.543.94-3.31-.826-2.37-2.37a1.724 1.724 0 00-1.065-2.572c-1.756-.426-1.756-2.924 0-3.35a1.724 1.724 0 001.066-2.573c-.94-1.543.826-3.31 2.37-2.37.996.608 2.296.07 2.572-1.065z"></path><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M15 12a3 3 0 11-6 0 3 3 0 016 0z"></path></svg>,
  Team: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 20h5v-2a3 3 0 00-5.356-1.857M17 20H7m10 0v-2c0-.656-.126-1.283-.356-1.857M7 20H2v-2a3 3 0 015.356-1.857M7 20v-2c0-.656.126-1.283.356-1.857m0 0a5.002 5.002 0 019.288 0M15 7a3 3 0 11-6 0 3 3 0 016 0zm6 3a2 2 0 11-4 0 2 2 0 014 0zM7 10a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>,
  Profile: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M16 7a4 4 0 11-8 0 4 4 0 018 0zM12 14a7 7 0 00-7 7h14a7 7 0 00-7-7z"></path></svg>,
  Logout: () => <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M17 16l4-4m0 0l-4-4m4 4H7m6 4v1a3 3 0 01-3 3H6a3 3 0 01-3-3V7a3 3 0 013-3h4a3 3 0 013 3v1"></path></svg>,
};

// Map role to specific navigation structure
const getRoleLinks = (role) => {
  switch (role) {
    case ROLES.ADMIN:
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'Dashboard' },
        { name: 'Users', path: '/admin', icon: 'Users' },
        { name: 'Roles', path: '/roles', icon: 'Roles' },
        { name: 'Reports', path: '/reports', icon: 'Reports' },
        { name: 'Settings', path: '/settings', icon: 'Settings' },
      ];
    case ROLES.MANAGER:
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'Dashboard' },
        { name: 'Team', path: '/manager', icon: 'Team' },
        { name: 'Reports', path: '/reports', icon: 'Reports' },
      ];
    case ROLES.EMPLOYEE:
      return [
        { name: 'Dashboard', path: '/dashboard', icon: 'Dashboard' },
        { name: 'Profile', path: '/profile', icon: 'Profile' },
      ];
    default:
      return [];
  }
};

const Sidebar = () => {
  const { isAuthenticated, user } = useSelector((state) => state.auth);
  const dispatch = useDispatch();
  const navigate = useNavigate();
  const location = useLocation();

  if (!isAuthenticated) return null;

  const links = getRoleLinks(user?.role);

  const handleLogout = () => {
    dispatch(clearCredentials());
    navigate('/login');
  };

  return (
    <aside className="w-64 h-screen fixed top-0 left-0 bg-slate-900/95 backdrop-blur-xl border-r border-white/5 flex flex-col transition-all duration-300 z-50 shadow-2xl">
      <div className="h-16 flex items-center px-6 border-b border-white/5 pt-2 pb-2">
        <div className="text-lg font-black bg-gradient-to-r from-blue-400 via-indigo-400 to-emerald-400 bg-clip-text text-transparent tracking-tight leading-tight">
          Role-Based<br/><span className="text-white">Authentication</span>
        </div>
      </div>

      <div className="flex-1 overflow-y-auto py-8 px-4 space-y-2">
        <div className="text-[10px] font-black text-slate-500 uppercase tracking-[0.2em] mb-4 px-2">Menu</div>
        {links.map((link) => {
          const isActive = location.pathname === link.path;
          const Icon = Icons[link.icon];
          return (
            <Link
              key={link.name}
              to={link.path}
              className={`flex items-center space-x-3 px-3 py-3 rounded-xl transition-all duration-300 group ${
                isActive 
                  ? 'bg-blue-500/10 text-blue-400 shadow-[inset_0_1px_0_rgba(255,255,255,0.05)]' 
                  : 'text-slate-400 hover:bg-white/5 hover:text-slate-200'
              }`}
            >
              <div className={`${isActive ? 'text-blue-400' : 'text-slate-500 group-hover:text-slate-300'} transition-colors`}>
                <Icon />
              </div>
              <span className="font-semibold text-sm">{link.name}</span>
            </Link>
          );
        })}
      </div>

      <div className="p-4 border-t border-white/5 bg-slate-900/50">
        <div className="flex items-center space-x-3 px-2 py-3 mb-2">
          <div className="w-9 h-9 rounded-full bg-gradient-to-br from-indigo-500 to-purple-500 flex items-center justify-center text-white font-bold text-sm shadow-lg shadow-indigo-500/20">
            {user?.name?.charAt(0).toUpperCase() || 'U'}
          </div>
          <div className="flex flex-col">
            <span className="text-sm font-bold text-slate-200">{user?.name || 'User'}</span>
            <span className="text-xs text-slate-500 font-medium capitalize">{user?.role}</span>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="w-full flex items-center justify-center space-x-2 bg-red-500/10 hover:bg-red-500/20 text-red-400 hover:text-red-300 border border-red-500/20 rounded-xl px-4 py-3 transition-all duration-200 font-semibold text-sm group"
        >
          <Icons.Logout />
          <span>Logout</span>
        </button>
      </div>
    </aside>
  );
};

export default Sidebar;
