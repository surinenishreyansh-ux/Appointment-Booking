import React, { useState } from 'react';
import { useNavigate } from 'react-router-dom';

export default function Login() {
  const navigate = useNavigate();
  const [formData, setFormData] = useState({ email: '', password: '' });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) {
      setErrors((prev) => ({ ...prev, [name]: '' }));
    }
  };

  const handleLogin = (e) => {
    e.preventDefault();
    const newErrors = {};

    if (!formData.email) {
      newErrors.email = 'Email address is required';
    } else if (!/\S+@\S+\.\S+/.test(formData.email)) {
      newErrors.email = 'Please enter a valid email address';
    }

    if (!formData.password) {
      newErrors.password = 'Password is required';
    } else if (formData.password.length < 6) {
      newErrors.password = 'Password must be at least 6 characters';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    setIsLoading(true);
    
    // Simulate secure network processing
    setTimeout(() => {
      setIsLoading(false);
      
      // Save user profile state to localStorage to activate Navbar access
      localStorage.setItem('user_session', JSON.stringify({ email: formData.email, isLoggedIn: true }));
      
      // Open the booking selection page instantly
      navigate('/appointments');
      
      // Force a slight navbar re-render to update links
      window.dispatchEvent(new Event('storage'));
    }, 1200);
  };

  return (
    <main className="max-w-md w-full mx-auto px-4 py-12 relative z-10">
      <div className="bg-white/40 backdrop-blur-xl border border-white/70 rounded-3xl p-8 shadow-2xl shadow-slate-200/50">
        
        <div className="text-center mb-8">
          <span className="text-4xl inline-block bg-white/60 p-3 rounded-2xl border border-white/80 shadow-xs mb-3" role="img" aria-label="Lock Icon">
            🔐
          </span>
          <h1 className="text-2xl font-black text-slate-800 tracking-tight">System Portal</h1>
          <p className="text-xs text-slate-500 mt-1">
            Please log in to your account to open the appointment scheduler.
          </p>
        </div>

        <form onSubmit={handleLogin} className="space-y-5">
          <div>
            <label htmlFor="email" className="block text-xs font-bold text-slate-500 uppercase tracking-wider mb-1.5 ml-1">
              Email Address
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@example.com"
              disabled={isLoading}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-white/60 focus:bg-white focus:outline-none focus:ring-2 ${
                errors.email ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500' : 'border-white/60 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
            />
            {errors.email && <span className="block text-xs font-medium text-rose-600 mt-1.5">⚠️ {errors.email}</span>}
          </div>

          <div>
            <div className="flex justify-between items-center mb-1.5 ml-1">
              <label htmlFor="password" className="block text-xs font-bold text-slate-500 uppercase tracking-wider">
                Password
              </label>
              <a href="#forgot" className="text-xs font-semibold text-indigo-600 hover:text-indigo-800 transition-colors">Forgot?</a>
            </div>
            <input
              type="password"
              id="password"
              name="password"
              value={formData.password}
              onChange={handleChange}
              placeholder="••••••••"
              disabled={isLoading}
              className={`w-full px-4 py-2.5 rounded-xl border text-sm transition-all bg-white/60 focus:bg-white focus:outline-none focus:ring-2 ${
                errors.password ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500' : 'border-white/60 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
            />
            {errors.password && <span className="block text-xs font-medium text-rose-600 mt-1.5">⚠️ {errors.password}</span>}
          </div>

          <button
            type="submit"
            disabled={isLoading}
            className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-4 rounded-xl text-sm shadow-md shadow-indigo-600/10 transition-all flex justify-center items-center gap-2 active:scale-[0.98] disabled:opacity-75"
          >
            {isLoading ? (
              <>
                <div className="w-4 h-4 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                <span>Verifying Access...</span>
              </>
            ) : (
              <span>Login & Book Appointment</span>
            )}
          </button>
        </form>
      </div>
    </main>
  );
}