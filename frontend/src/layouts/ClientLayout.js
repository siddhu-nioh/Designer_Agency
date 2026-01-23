import React from 'react';
import { Link, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';

const ClientLayout = ({ children }) => {
  const location = useLocation();
  const navigate = useNavigate();
  const { user, logout } = useAuth();

  const navItems = [
    { path: '/client/dashboard', icon: 'dashboard', label: 'Dashboard', fillIcon: true },
    { path: '/client/projects', icon: 'assignment', label: 'Projects' },
    { path: '/client/tasks', icon: 'checklist', label: 'Tasks' },
    { path: '/client/messages', icon: 'chat_bubble', label: 'Messages' },
    { path: '/client/settings', icon: 'settings', label: 'Settings' },
  ];

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="text-white min-h-screen font-sans overflow-hidden selection:bg-[#FF6A2B] selection:text-white" style={{
      background: 'radial-gradient(circle at 0% 0%, rgba(0, 51, 255, 0.15), transparent 45%), radial-gradient(circle at 100% 0%, rgba(0, 17, 51, 0.4), transparent 40%), radial-gradient(circle at 50% 50%, rgba(0, 51, 255, 0.05), transparent 60%)',
      backgroundColor: '#000000',
      backgroundAttachment: 'fixed'
    }}>
      {/* <div className="fixed top-0 left-0 w-full h-full pointer-events-none opacity-8 z-50" style={{
        backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuBQUFUGDqy4MgUB_XkqHu3CsolmlVM76xzZF9KYMPGxdONOtNjB4mSpgON8gRBs7p7TV30z1QqWL3sDHv89WDnjoNum95tSjXoRi1q_CWjFU5i2_4HPAmr_ZXaJFhk3OECrtP3febcao1zjs9Qy500lJ9fDx0HJkzojnztgLRjKA6WHLSMosSy6gVZeHRGrQW7qulVpg3-NUysmBb7Jc3Qp560YGPRWVvZ_BN9IESX2O1cB45M4MT6qc_9t_wnaDaJ-qFfWuqKm19I)'
      }}></div> */}

      <div className="flex h-screen overflow-hidden relative z-10">
        <aside className="w-72 flex-shrink-0 flex flex-col rounded-[2.5rem] overflow-hidden hidden md:flex m-6" style={{
          background: 'rgba(0, 0, 0, 0.4)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div className="p-8">
            <div className="flex items-center gap-3 mb-12">
              <div className="w-10 h-10 bg-[#FF6A2B] rounded-xl flex items-center justify-center shadow-[0_0_20px_rgba(255,106,43,0.3)]">
                <span className="material-symbols-outlined text-white" style={{ fontVariationSettings: "'FILL' 1" }}>bolt</span>
              </div>
              <span className="text-2xl font-black tracking-tighter text-white uppercase">agntix</span>
            </div>

            <nav className="space-y-3">
              {navItems.map((item) => {
                const isActive = location.pathname === item.path;
                return (
                  <Link
                    key={item.path}
                    to={item.path}
                    className={`flex items-center gap-4 px-6 py-4 rounded-2xl transition-all ${
                      isActive
                        ? 'bg-[#FF6A2B] text-white shadow-[0_0_30px_rgba(255,106,43,0.2)]'
                        : 'text-white/50 hover:text-white hover:bg-white/5'
                    }`}
                    data-testid={`nav-${item.label.toLowerCase()}`}
                  >
                    <span className={`material-symbols-outlined ${isActive ? 'text-white' : 'text-white/50 group-hover:text-white'}`} style={{ fontVariationSettings: item.fillIcon && isActive ? "'FILL' 1" : "'FILL' 0" }}>{item.icon}</span>
                    <span className="font-bold">{item.label}</span>
                  </Link>
                );
              })}
            </nav>
          </div>

          <div className="mt-auto p-8">
            <div className="bg-black/20 border border-white/5 p-6 rounded-3xl backdrop-blur-sm">
              <p className="text-[10px] font-black text-[#FF6A2B] uppercase tracking-[0.2em] mb-2">Support</p>
              <p className="text-xs text-white/50 mb-4 leading-relaxed font-medium">Your manager is available.</p>
              <button className="w-full py-3 bg-white/5 hover:bg-white/10 border border-white/10 text-white rounded-xl text-xs font-bold transition-all">Contact Manager</button>
            </div>
            <button
              onClick={handleLogout}
              className="w-full mt-4 py-3 bg-red-500/10 hover:bg-red-500/20 border border-red-500/20 text-red-400 rounded-xl text-xs font-bold transition-all flex items-center justify-center gap-2"
              data-testid="logout-button"
            >
              <span className="material-symbols-outlined text-[18px]">logout</span>
              Logout
            </button>
          </div>
        </aside>

        <main className="flex-1 flex flex-col overflow-hidden">
          <header className="h-24 flex items-center justify-between px-10">
            <div className="flex-1 max-w-2xl">
              <div className="relative group">
                <span className="material-symbols-outlined absolute left-5 top-1/2 -translate-y-1/2 text-white/40 group-focus-within:text-[#FF6A2B] transition-colors">search</span>
                <input
                  className="w-full bg-black/20 border border-white/5 hover:border-white/10 rounded-2xl py-3.5 pl-14 pr-6 focus:ring-1 focus:ring-[#FF6A2B]/40 focus:border-[#FF6A2B]/40 text-white placeholder:text-white/30 transition-all outline-none backdrop-blur-md"
                  placeholder="Search resources..."
                  type="text"
                />
              </div>
            </div>

            <div className="flex items-center gap-6 ml-8">
              <button className="w-12 h-12 rounded-2xl bg-black/20 border border-white/5 text-white hover:bg-white/10 transition-all flex items-center justify-center backdrop-blur-md">
                <span className="material-symbols-outlined">notifications</span>
              </button>
              <div className="h-8 w-[1px] bg-white/10"></div>
              <div className="flex items-center gap-4 group cursor-pointer" data-testid="user-profile">
                <div className="text-right hidden sm:block">
                  <p className="text-sm font-bold text-white">{user?.full_name}</p>
                  <p className="text-[11px] text-white/40 font-bold uppercase tracking-widest">Premium Client</p>
                </div>
                <img
                  alt="Profile"
                  className="w-12 h-12 rounded-2xl object-cover border border-white/10"
                  src={user?.avatar_url || 'https://lh3.googleusercontent.com/aida-public/AB6AXuA0C92rC9m6Cp1ycuYXJu3OueOxLWkWh9XpZNmBIKCbQpRc2JfhZlUwge_vmv5kjDVBtMk_f7tbuNqqen0lcRelIkAJvGgj_9kP9_PQ9D8PJE84b-1wWLl-ZVslVRnwlgznSEhI23xEAuRb8pBMRx9YwdNhtZdMwNhL1dTt32jaRXG-qfbHOab4zzLKE3IBo_MP7HD6S38m76wfvKFh3Iy6GKEwP5tnILaAA6osUu4RhQDOJ_bt2r8EzFfh39c_sODAjoTMUb9bhro'}
                />
              </div>
            </div>
          </header>

          <div className="flex-1 overflow-y-auto px-10 pb-10" style={{ scrollbarWidth: 'thin' }}>
            {children}
          </div>
        </main>
      </div>

      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    </div>
  );
};

export default ClientLayout;
