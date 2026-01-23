import React, { useState } from 'react';
import { useNavigate, Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import Loader from '../components/Loader';

const Signup = () => {
  const [formData, setFormData] = useState({
    full_name: '',
    company: '',
    email: '',
    password: ''
  });
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState('');
  const navigate = useNavigate();
  const { signup } = useAuth();

  const handleChange = (e) => {
    setFormData({
      ...formData,
      [e.target.name]: e.target.value
    });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setError('');
    setLoading(true);

    const result = await signup({ ...formData, role: 'client' });
    
    setLoading(false);
    
    if (result.success) {
      navigate('/client/dashboard');
    } else {
      setError(result.error);
    }
  };

  return (
    <div className="bg-black font-sans antialiased text-white min-h-screen flex flex-col items-center justify-center relative overflow-hidden">
      {/* Film grain */}
      <div className="fixed inset-0 pointer-events-none z-50 opacity-8" style={{
        backgroundImage: 'url("https://grains.notion.so/images/grain.png")'
      }}></div>

      {/* Gradient blobs */}
      <div className="fixed top-[-10%] left-[-5%] w-[600px] h-[600px] rounded-full bg-blue-600/20 blur-[150px] pointer-events-none"></div>
      <div className="fixed bottom-[-10%] right-[-5%] w-[600px] h-[600px] rounded-full bg-pink-600/15 blur-[150px] pointer-events-none"></div>

      <div className="relative z-10 w-full max-w-[1440px] px-6 py-12 flex flex-col items-center">
        <h1 className="text-6xl md:text-8xl lg:text-[120px] font-black tracking-tighter text-white uppercase text-center mb-8 leading-none select-none">
          START YOUR<br/>JOURNEY
        </h1>

        <div className="w-full max-w-lg p-10 rounded-[2rem] shadow-2xl relative" style={{
          background: 'rgba(255, 255, 255, 0.03)',
          backdropFilter: 'blur(24px)',
          border: '1px solid rgba(255, 255, 255, 0.08)'
        }}>
          <div className="flex flex-col gap-6">
            <div className="text-center mb-4">
              <h2 className="text-xl font-semibold text-white/90">Client Registration</h2>
              <p className="text-sm text-white/40 mt-1">Join the Agntix ecosystem</p>
            </div>

            {error && (
              <div className="p-4 bg-red-500/10 border border-red-500/20 rounded-xl text-red-500 text-sm">
                {error}
              </div>
            )}

            <form onSubmit={handleSubmit} className="space-y-5">
              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="full_name">
                  Full Name
                </label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
                  id="full_name"
                  name="full_name"
                  type="text"
                  placeholder="John Doe"
                  value={formData.full_name}
                  onChange={handleChange}
                  required
                  data-testid="signup-fullname-input"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="company">
                  Company Name
                </label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
                  id="company"
                  name="company"
                  type="text"
                  placeholder="Acme Corp"
                  value={formData.company}
                  onChange={handleChange}
                  data-testid="signup-company-input"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="email">
                  Email Address
                </label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
                  id="email"
                  name="email"
                  type="email"
                  placeholder="john@example.com"
                  value={formData.email}
                  onChange={handleChange}
                  required
                  data-testid="signup-email-input"
                />
              </div>

              <div className="space-y-2">
                <label className="block text-xs font-medium uppercase tracking-widest text-white/50 ml-1" htmlFor="password">
                  Password
                </label>
                <input
                  className="w-full bg-white/5 border border-white/10 rounded-xl px-4 py-4 text-white placeholder-white/20 focus:ring-1 focus:ring-[#FF6A2B] focus:border-[#FF6A2B] outline-none transition-all"
                  id="password"
                  name="password"
                  type="password"
                  placeholder="••••••••"
                  value={formData.password}
                  onChange={handleChange}
                  required
                  data-testid="signup-password-input"
                />
              </div>

              <button
                className="w-full bg-[#FF6A2B] hover:bg-[#FF824D] text-white font-bold py-5 px-6 rounded-xl transition-all duration-300 shadow-[0_0_30px_rgba(255,106,43,0.3)] mt-8 flex items-center justify-center group uppercase tracking-widest text-sm disabled:opacity-50 disabled:cursor-not-allowed"
                type="submit"
                disabled={loading}
                data-testid="signup-submit-button"
              >
                {loading ? (
                  <Loader size="small" />
                ) : (
                  <>
                    Create Client Account
                    <span className="material-symbols-outlined ml-2 text-[20px] group-hover:translate-x-1 transition-transform">arrow_forward</span>
                  </>
                )}
              </button>
            </form>

            <div className="flex flex-col items-center gap-4 mt-8 pt-6 border-t border-white/10">
              <p className="text-white/40 text-sm">
                Already have an account?{' '}
                <Link to="/login" className="text-white hover:text-[#FF6A2B] font-medium transition-colors underline underline-offset-4">
                  Log in
                </Link>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 text-white/20 flex items-center gap-3 select-none">
          <span className="h-[1px] w-8 bg-white/10"></span>
          <span className="text-[10px] uppercase tracking-[0.3em] font-bold">Agntix Digital Agency</span>
          <span className="h-[1px] w-8 bg-white/10"></span>
        </div>
      </div>

      <link href="https://fonts.googleapis.com/css2?family=Material+Symbols+Outlined:wght,FILL@100..700,0..1&display=swap" rel="stylesheet" />
    </div>
  );
};

export default Signup;