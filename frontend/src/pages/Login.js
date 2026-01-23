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
    <div className="bg-black font-sans antialiased text-white min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Film grain overlay */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-[0.02]" style={{
        backgroundImage: 'url("https://grains.notion.so/images/grain.png")'
      }}></div>

      {/* Gradient blobs */}
      <div className="fixed top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-purple-600/15 blur-[150px] pointer-events-none"></div>

      {/* Main Content */}
      <div className="relative z-10 w-full max-w-[1440px] px-6 py-12 flex flex-col items-center">
        {/* Hero Title */}
        <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black tracking-tighter text-white uppercase text-center mb-8 leading-none select-none">
          WELCOME<br/>BACK
        </h1>

        {/* Login Card */}
        <div className="w-full max-w-lg p-10 rounded-[2rem] shadow-2xl relative" style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div className="flex flex-col gap-6">
            {/* Card Header */}
            <div className="text-center mb-4">
              <h2 className="text-xl font-semibold text-white/90">Client Portal</h2>
              <p className="text-sm text-white/40 mt-1">Access your project dashboard</p>
            </div>

            {/* Error Message */}
            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                {error}
              </div>
            )}

            {/* Login Form */}
            <form onSubmit={handleSubmit} className="space-y-5">
              {/* Email Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="email">
                  Email Address
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-white/40">
                    <span className="material-symbols-outlined text-[20px]">mail</span>
                  </span>
                  <input
                    className="w-full pl-12 pr-4 bg-white/5 border border-white/10 rounded-xl py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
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

              {/* Password Field */}
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="password">
                  Password
                </label>
                <div className="relative">
                  <span className="absolute inset-y-0 left-0 pl-4 flex items-center text-white/40">
                    <span className="material-symbols-outlined text-[20px]">lock</span>
                  </span>
                  <input
                    className="w-full pl-12 pr-12 bg-white/5 border border-white/10 rounded-xl py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
                    id="password"
                    type={showPassword ? 'text' : 'password'}
                    placeholder="••••••••"
                    value={password}
                    onChange={(e) => setPassword(e.target.value)}
                    required
                    data-testid="login-password-input"
                  />
                  <button
                    className="absolute inset-y-0 right-0 pr-4 flex items-center text-white/40 hover:text-white/60"
                    type="button"
                    onClick={() => setShowPassword(!showPassword)}
                  >
                    <span className="material-symbols-outlined text-[20px]">
                      {showPassword ? 'visibility_off' : 'visibility'}
                    </span>
                  </button>
                </div>
              </div>

              {/* Submit Button */}
              <button
                className="w-full bg-[#FF6A2B] hover:bg-[#FF824D] text-white font-bold py-5 px-6 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(255,106,43,0.3)] mt-8 flex items-center justify-center group uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
                data-testid="login-submit-button"
              >
                {loading ? (
                  <Loader size="small" />
                ) : (
                  <>
                    Login to Portal
                    <span className="material-symbols-outlined ml-2 text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            {/* Test Credentials */}
            <div className="p-4 bg-blue-500/10 border border-blue-500/20 rounded-xl mt-6">
              <p className="text-xs text-blue-400 font-semibold mb-2 uppercase tracking-widest">Test Credentials:</p>
              <p className="text-xs text-white/60">Client: test@client.com / password123</p>
              <p className="text-xs text-white/60">Admin: admin@agntix.com / password123</p>
            </div>

            {/* Signup Link */}
            <div className="flex flex-col items-center gap-4 mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-sm">
                Not a client yet?{' '}
                <Link to="/signup" className="text-white hover:text-[#FF6A2B] font-medium transition-colors underline underline-offset-4">
                  Start a Project
                </Link>
              </p>
            </div>
          </div>
        </div>

        {/* Footer Branding */}
        <div className="mt-12 text-white/20 flex items-center gap-3 select-none">
          <span className="h-[1px] w-8 bg-white/10"></span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Agntix Digital Agency</span>
          <span className="h-[1px] w-8 bg-white/10"></span>
        </div>
      </div>

      {/* Material Symbols Font */}
      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    </div>
  );
};

export default Login;