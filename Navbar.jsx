import React, { useState, useEffect } from 'react';
import { Link, NavLink, useNavigate } from 'react-router-dom';

export default function Navbar() {
  const navigate = useNavigate();
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Synchronize dynamic user login session metrics status tracking
  const checkUserSession = () => {
    const session = localStorage.getItem('user_session');
    if (session) {
      try {
        setIsLoggedIn(JSON.parse(session).isLoggedIn);
      } catch (e) {
        setIsLoggedIn(false);
      }
    } else {
      setIsLoggedIn(false);
    }
  };

  useEffect(() => {
    checkUserSession();
    // Listen for custom authentication changes across pages
    window.addEventListener('storage', checkUserSession);
    return () => window.removeEventListener('storage', checkUserSession);
  }, []);

  const handleLogout = () => {
    localStorage.removeItem('user_session');
    setIsLoggedIn(false);
    navigate('/');
  };

  return (
    <header className="bg-white/40 backdrop-blur-md border-b border-white/50 sticky top-0 z-50 shadow-sm shadow-slate-100/50">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          
          <div className="flex items-center gap-6">
            <div className="flex-shrink-0">
              <Link 
                to={isLoggedIn ? "/appointments" : "/"} 
                className="flex items-center gap-2 font-bold text-slate-800 text-lg tracking-tight focus:outline-none rounded"
              >
                <span className="text-indigo-600 font-extrabold text-xl">📅</span>
                <span className="hidden sm:inline">BookingSystem</span>
              </Link>
            </div>

            {/* Render Links ONLY if user session verification evaluates true */}
            {isLoggedIn && (
              <nav className="flex space-x-1" aria-label="Protected Navigation">
                <NavLink 
                  to="/appointments" 
                  className={({ isActive }) => 
                    `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isActive 
                        ? 'text-indigo-700 bg-white/60 shadow-xs border border-white/40 font-semibold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
                    }`
                  }
                >
                  Book Now
                </NavLink>

                <NavLink 
                  to="/view-appointments" 
                  className={({ isActive }) => 
                    `px-3 py-1.5 rounded-xl text-xs sm:text-sm font-medium transition-all ${
                      isActive 
                        ? 'text-indigo-700 bg-white/60 shadow-xs border border-white/40 font-semibold' 
                        : 'text-slate-600 hover:text-slate-900 hover:bg-white/30'
                    }`
                  }
                >
                  View Appointments
                </NavLink>
              </nav>
            )}
          </div>

          {/* Conditional Session Action Display controls */}
          <div>
            {isLoggedIn ? (
              <button
                onClick={handleLogout}
                className="px-4 py-2 rounded-xl text-xs sm:text-sm font-bold transition-all border bg-white/60 text-rose-600 border-white/80 hover:bg-rose-50 hover:border-rose-200"
              >
                Sign Out ⚙️
              </button>
            ) : (
              <div className="text-xs font-bold text-slate-400 bg-slate-100/50 px-3 py-1.5 border border-slate-200/40 rounded-lg">
                🔒 System Protected
              </div>
            )}
          </div>

        </div>
      </div>
    </header>
  );
}