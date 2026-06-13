import React from 'react';
import { BrowserRouter as Router, Routes, Route } from 'react-router-dom';
import Navbar from './components/Navbar';
import Appointments from './pages/Appointments';
import Booking from './pages/Booking';
import Confirmation from './pages/Confirmation';
import ViewAppointments from './pages/ViewAppointments';
import Login from './pages/Login';

function App() {
  return (
    <Router>
      <div className="min-h-screen bg-gradient-to-tr from-slate-50 via-indigo-50/40 to-sky-100/60 flex flex-col font-sans antialiased text-slate-800 relative overflow-x-hidden">
        
        {/* Ambient background decoration blobs for glassmorphism */}
        <div className="absolute top-[-10%] left-[-10%] w-[600px] h-[600px] rounded-full bg-gradient-to-tr from-indigo-400/10 to-purple-400/10 blur-[120px] pointer-events-none z-0"></div>
        <div className="absolute bottom-[10%] right-[-5%] w-[500px] h-[500px] rounded-full bg-gradient-to-br from-sky-400/10 to-emerald-400/10 blur-[100px] pointer-events-none z-0"></div>

        {/* Global Navigation Header */}
        <Navbar />

        {/* Dynamic Route Container */}
        <div className="flex-grow flex flex-col justify-center relative z-10">
          <Routes>
            {/* The entry point of the website is now the Login Page */}
            <Route path="/" element={<Login />} /> 
            
            {/* Post-login internal app pages */}
            <Route path="/appointments" element={<Appointments />} />
            <Route path="/booking" element={<Booking />} />
            <Route path="/confirmation" element={<Confirmation />} />
            <Route path="/view-appointments" element={<ViewAppointments />} />
            
            {/* Fallback Route */}
            <Route 
              path="*" 
              element = {
                <div className="text-center py-16">
                  <h2 className="text-2xl font-bold text-slate-800 mb-2">404 - Page Not Found</h2>
                  <p className="text-slate-500 text-sm mb-4">The URL page you are looking for does not exist.</p>
                  <a href="/" className="text-indigo-600 hover:text-indigo-800 font-semibold text-sm">
                    Go to Login Screen
                  </a>
                </div>
              } 
            />
          </Routes>
        </div>

        {/* Minimal Footer */}
        <footer className="py-6 border-t border-white/40 bg-white/30 backdrop-blur-md text-center relative z-10">
          <p className="text-xs text-slate-400 font-medium">
            © {new Date().getFullYear()} Appointment Booking System. Student Web Project Demo.
          </p>
        </footer>

      </div>
    </Router>
  );
}

export default App;