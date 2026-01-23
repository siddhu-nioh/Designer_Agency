import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const AdminLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/admin/dashboard', icon: 'dashboard', label: 'Overview', fillIcon: true },
    { path: '/admin/projects', icon: 'folder_open', label: 'Projects' },
    { path: '/admin/clients', icon: 'group', label: 'Clients' },
    { path: '/admin/finance', icon: 'payments', label: 'Finances' },
    { path: '/admin/tasks', icon: 'task_alt', label: 'Tasks' },
    { path: '/admin/meetings', icon: 'video_chat', label: 'Meetings' },
    { path: '/admin/messages', icon: 'forum', label: 'Messages' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="bg-[#000000] font-sans antialiased text-white min-h-screen overflow-hidden">
      <div className="fixed top-[-10%] left-[-10%] w-[40%] h-[40%] rounded-full bg-blue-900/30 blur-[150px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[40%] h-[40%] rounded-full bg-blue-900/20 blur-[150px] pointer-events-none z-0"></div>

      <div className="flex h-screen relative z-10">
        <aside className="w-64 border-r border-white/5 bg-white/5 backdrop-blur-xl flex flex-col">
          <div className="p-8">
            <div className="flex items-center gap-3">
              <div className="w-8 h-8 bg-[#f2670d] rounded-lg flex items-center justify-center font-black italic text-sm">A</div>
              <span className="text-xl font-extrabold tracking-tighter">AGNTIX</span>
            </div>
          </div>

          <nav className="flex-1 px-4 space-y-1">
            {navItems.map((item) => {
              const isActive = location.pathname === item.path;
              return (
                <Link
                  key={item.path}
                  to={item.path}
                  className={`flex items-center gap-3 px-4 py-3 rounded-xl font-bold transition-all ${
                    isActive
                      ? 'bg-[#f2670d]/10 text-[#f2670d] border border-[#f2670d]/20'
                      : 'text-slate-400 hover:bg-white/5 hover:text-white'
                  }`}
                  data-testid={`admin-nav-${item.label.toLowerCase()}`}
                >
                  <span className="material-symbols-outlined" style={{ fontVariationSettings: isActive && item.fillIcon ? "'FILL' 1" : "'FILL' 0" }}>{item.icon}</span>
                  <span>{item.label}</span>
                </Link>
              );
            })}
          </nav>

          <div className="p-4 border-t border-white/5">
            <div className="mt-4 p-4 rounded-2xl bg-gradient-to-br from-indigo-900/40 to-black border border-white/5">
              <p className="text-xs text-slate-400 font-semibold mb-2 uppercase">Current User</p>
              <div className="flex items-center gap-3">
                <img
                  alt="Designer Avatar"
                  className="w-8 h-8 rounded-lg object-cover"
                  src={user?.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuBOfhGXDsgtFod9JBBrVk6gWXzuyEx_j8ojzPM2Mwnm7DsR3tR5sm3gKuvGjFAvKiFQYsl8U97e3AGiEH-l5Xvbusqbm5IBhunuHkhzIgIcCKVMuM82bvim4xnmWOPlORL1aMrtvJjt4ludDbJ5nF0e3MeyVTf16PpzK7gLlDAeFBO7el04bzppauLXHl4lKccFiRmuuosgbR5_uk-1UJ7FxcOBJc_3I0np71Th3azSUiOyi4aphCOEnqSfzp9z8223CLf9zP7Uxqw'}
                />
                <div>
                  <p className="text-sm font-bold leading-none">{user?.full_name}</p>
                  <p className="text-[10px] text-slate-500 font-medium">Sr. Designer</p>
                </div>
              </div>
            </div>
            <button
              onClick={handleLogout}
              className="w-full mt-4 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
              data-testid="admin-logout-button"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 overflow-y-auto px-8 py-10">
          <div className="max-w-[1200px] mx-auto">
            {children}
          </div>
        </main>
      </div>

      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    </div>
  );
};

export default AdminLayout;
