     import React from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';

/**
 * Confirmation Page Component
 * Renders the success receipt after the asynchronous booking simulation completes.
 * Reads data safely from router state. Offers seamless navigation to book another slot.
 */
export default function Confirmation() {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve the booking details sent from the simulated submission
  const booking = location.state?.bookingDetails || null;

  // ----- RENDER SCENE 1: DIRECT ACCESS WITHOUT BOOKING (FALLBACK) -----
  if (!booking) {
    return (
      <main className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
          <span className="text-4xl block mb-4" role="img" aria-hidden="true">⚠️</span>
          <h2 className="font-bold text-slate-800 text-lg mb-2">No Confirmation Records</h2>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            We couldn't find any recent active booking session records to display.
          </p>
          <Link 
            to="/appointments" 
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Go to Appointments
          </Link>
        </div>
      </main>
    );
  }

  // ----- RENDER SCENE 2: CONFIRMED DETAILS SUMMARY -----
  return (
    <main className="max-w-xl mx-auto px-4 py-12 sm:py-16">
      <div className="bg-white border border-slate-200 rounded-2xl p-6 sm:p-10 shadow-sm text-center">
        
        {/* Success Tick & Main Title */}
        <div className="mb-6 flex flex-col items-center">
          <span className="text-5xl mb-4 block" role="img" aria-label="Green Checkmark Badge">
            ✅
          </span>
          <h1 className="text-2xl sm:text-3xl font-extrabold text-slate-800 tracking-tight leading-tight">
            Appointment Booked Successfully
          </h1>
          <p className="text-slate-500 text-sm mt-1.5 font-medium">
            Your appointment has been registered and scheduled in the system.
          </p>
        </div>

        {/* Formatted Receipt / Card details */}
        <div className="bg-slate-50 rounded-xl p-5 border border-slate-200/60 text-left mb-8 space-y-3.5">
          
          <div className="flex justify-between items-start border-b border-slate-200/60 pb-3 text-sm">
            <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
              Client Name
            </span>
            <span className="font-semibold text-slate-800 text-right">
              {booking.userName}
            </span>
          </div>

          <div className="flex justify-between items-start border-b border-slate-200/60 pb-3 text-sm">
            <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
              Appointment Category
            </span>
            <span className="font-semibold text-indigo-700 text-right">
              {booking.appointmentName}
            </span>
          </div>

          <div className="flex justify-between items-start border-b border-slate-200/60 pb-3 text-sm">
            <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
              Date Chosen
            </span>
            <span className="font-semibold text-slate-800 text-right">
              {booking.date}
            </span>
          </div>

          <div className="flex justify-between items-start text-sm">
            <span className="text-slate-400 font-semibold text-xs uppercase tracking-wider">
              Selected Time
            </span>
            <span className="font-bold text-slate-800 bg-white border border-slate-200 px-2.5 py-0.5 rounded text-xs shadow-sm">
              ⏰ {booking.time}  
            </span>
          </div>

        </div>

        {/* Help Note for Viva / Student presentation */}
        <div className="p-3.5 bg-indigo-50/50 border border-indigo-100 rounded-lg text-left text-xs text-indigo-700 leading-relaxed font-medium mb-8">
          📚 <strong className="font-bold">Viva Note:</strong> Because this is a frontend-only demonstration project, no database records have been changed. The details displayed above were passed dynamically via React state router hooks.
        </div>

        {/* CTA Button to Book Another */}
        <div>
          <button
            onClick={() => navigate('/appointments')}
            className="w-full sm:w-auto bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-3 px-8 rounded-xl transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            aria-label="Book another appointment category"
          >
            Book Another Appointment
          </button>
        </div>

      </div>
    </main>
  );
}
