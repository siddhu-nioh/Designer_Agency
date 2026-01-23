import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Login = () => {
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const [showPassword, setShowPassword] = useState(false);
  const navigate = useNavigate();
  const { login } = useAuth();

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await login({ email, password });
    
    setLoading(false);
    
    if (result.success) {
      // Navigate based on user role
      if (result.user.role === 'admin') {
        navigate('/admin/dashboard');
      } else {
        navigate('/client/dashboard');
      }
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="bg-background-light dark:bg-background-dark font-sans min-h-screen flex flex-col relative overflow-hidden">
      {/* Background Effects */}
      <div className="fixed inset-0 z-0" style={{
        background: 'radial-gradient(at 0% 0%, #1e1b4b 0%, transparent 50%), radial-gradient(at 100% 0%, #4c1d95 0%, transparent 50%), radial-gradient(at 100% 100%, #831843 0%, transparent 50%), radial-gradient(at 0% 100%, #1e1b4b 0%, transparent 50%)',
        backgroundColor: '#0A0A0F'
      }}>
        <div className="absolute inset-0 opacity-5" style={{
          backgroundImage: 'url(https://lh3.googleusercontent.com/aida-public/AB6AXuCcZrntpzmP-tn9SOP8X1xCP8Zk44bnmO9wH-brdpvwjXNuasE-iHStksX-PJ6z8p4QNp7Uw5orhlKwMj59wIKUvk0AkRPjPe5Sv57QHtFULw39NrzL-gyClgpPTRm5nRaozrCEQKZc9lMbXcpda7cnw6kzJbuN1GphHSSxn8pknKcv4RURGAWRZDOwANNhHXrSNhVUhsHCdnyBntRDxBpSXRaJJg1etWsbh-s6hg7iLxuUmFGsBoAWaBrmbzwP8pg_6BgT__Vm_io)',
          filter: 'contrast(170%) brightness(1000%)'
        }}></div>
      </div>

      {/* Navigation */}
      <nav className="relative z-10 w-full px-6 py-8 md:px-12 flex justify-between items-center">
        <div className="flex items-center gap-2">
          <div className="w-8 h-8 bg-white rounded-full flex items-center justify-center">
            <div className="w-4 h-4 bg-[#FF622E] rounded-sm transform rotate-45"></div>
          </div>
          <span className="text-2xl font-extrabold tracking-tighter text-white" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>agntix</span>
        </div>
      </nav>

      {/* Main Content */}
      <main className="relative z-10 flex-grow flex items-center justify-center p-6">
        <div className="w-full max-w-[480px]">
          <div className="bg-white/95 dark:bg-[#12121A]/90 backdrop-blur-2xl rounded-2xl shadow-2xl p-8 md:p-12 border border-white/20 dark:border-white/5">
            <div className="text-center mb-10">
              <h5 className="text-[#FF622E] font-bold uppercase tracking-widest text-xs mb-3">Welcome Back</h5>
              <h2 className="text-3xl md:text-4xl font-extrabold text-slate-900 dark:text-white leading-tight" style={{ fontFamily: "'Plus Jakarta Sans', sans-serif" }}>
                Client Portal
              </h2>
              <p className="mt-3 text-slate-500 dark:text-slate-400 text-sm">
                Access your project dashboard and files.
              </p>
            </div>

            {error && (
              <div className="mb-6 p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-6">
              <div className="space-y-2">
                <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </span>
                  <input
                    className="block w-full pl-11 pr-4 py-3.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF622E] focus:border-transparent transition-all"
                    id="email"
                    type="email"
                    placeholder="name@company.com"
                    value={email}
                    onChange={(e) => setEmail(e.target.value)}
                    required
                    data-testid="login-email-input"
                  />
                </div>
              </div>

              <div className="space-y-2">
                <div className="flex justify-between items-center">
                  <label className="block text-sm font-semibold text-slate-700 dark:text-slate-300" htmlFor="password">
                    Password
                  </label>
                </div>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-slate-400">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </span>
                  <input
                    className="block w-full pl-11 pr-12 py-3.5 bg-slate-50 dark:bg-white/5 border border-slate-200 dark:border-white/10 rounded-xl text-slate-900 dark:text-white placeholder-slate-400 focus:outline-none focus:ring-2 focus:ring-[#FF622E] focus:border-transparent transition-all"
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    data-testid="login-password-input"
                  />
                  <button
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-slate-400 hover:text-slate-600 dark:hover:text-slate-200"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              <button
                className="group w-full relative overflow-hidden bg-[#FF622E] hover:bg-orange-600 text-white font-bold py-4 rounded-xl shadow-lg shadow-[#FF622E]/25 transition-all flex items-center justify-center gap-2 transform active:scale-[0.98] disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
                data-testid="login-submit-button"
              >
                {loading ? (
                  <Loader size="small" />
                ) : (
                  <>
                    <span>Login to Portal</span>
                    <span className="material-symbols-outlined text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <p className="mt-8 text-center text-sm text-slate-500 dark:text-slate-400">
              Not a client yet?{' '}
              <Link to="/signup" className="font-bold text-[#FF622E] hover:underline">
                Start a Project
              </Link>
            </p>

            <div className="mt-6 p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl">
              <p className="text-xs text-blue-400 font-semibold mb-2">Test Credentials:</p>
              <p className="text-xs text-slate-300">Client: test@client.com / password123</p>
              <p className="text-xs text-slate-300">Admin: admin@agntix.com / password123</p>
            </div>
          </div>
        </div>
      </main>

      <footer className="relative z-10 w-full p-8 text-center">
        <p className="text-xs text-white/40 tracking-widest uppercase">
          © 2026 Sid's Agentix Digital Agency. All rights reserved.
        </p>
      </footer>

      {/* Add Material Symbols font */}
      <link
        href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:opsz,wght,FILL,GRAD@24,400,0,0"
        rel="stylesheet"
      />
      <link
        href="https://fonts.googleapis.com/css2?family=Plus+Jakarta+Sans:wght@700;800&display=swap"
        rel="stylesheet"
      />
    </div>
  );
};

export default Login;