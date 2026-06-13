import React, { useState, useEffect } from 'react';
import { Link } from 'react-router-dom';

export default function ViewAppointments() {
  const [appointments, setAppointments] = useState([]);

  // Fetch booked entries from local storage on component mount
  useEffect(() => {
    const savedData = localStorage.getItem('booked_appointments');
    if (savedData) {
      try {
        setAppointments(JSON.parse(savedData));
      } catch (e) {
        console.error("Failed to parse appointments data", e);
      }
    }
  }, []);

  // Filter function to handle appointment cancellation
  const handleCancel = (id) => {
    if (window.confirm("Are you sure you want to cancel this appointment?")) {
      const updatedAppointments = appointments.filter(app => app.id !== id);
      setAppointments(updatedAppointments);
      localStorage.setItem('booked_appointments', JSON.stringify(updatedAppointments));
    }
  };

  return (
    <main className="max-w-4xl mx-auto px-4 py-8 sm:py-12 w-full">
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
          Your Booked Appointments
        </h1>
        <p className="text-sm text-slate-500 mt-1">
          Review details, schedules, or manage adjustments for your active reservations.
        </p>
      </div>

      {appointments.length === 0 ? (
        /* Empty State */
        <div className="bg-white border border-slate-200 rounded-xl p-8 sm:p-12 text-center max-w-md mx-auto shadow-sm">
          <span className="text-4xl mb-4 block" role="img" aria-hidden="true">📭</span>
          <h2 className="text-lg font-bold text-slate-800 mb-1">No appointments found</h2>
          <p className="text-slate-500 text-sm mb-6 leading-relaxed">
            You currently do not have any active bookings scheduled in our system database.
          </p>
          <Link
            to="/appointments"
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Book Your First Slot
          </Link>
        </div>
      ) : (
        /* Appointments List Layout */
        <div className="space-y-4">
          {appointments.map((app) => (
            <div 
              key={app.id} 
              className="bg-white border border-slate-200 rounded-xl p-5 sm:p-6 shadow-sm flex flex-col sm:flex-row sm:items-center justify-between gap-4 hover:border-indigo-100 transition-all"
            >
              <div className="flex items-start gap-4">
                <span className="text-3xl p-2.5 bg-slate-50 border border-slate-100 rounded-xl inline-block" role="img" aria-label="Service Icon">
                  {app.serviceIcon || '📅'}
                </span>
                <div>
                  <h3 className="font-bold text-slate-800 text-base sm:text-lg leading-tight">
                    {app.serviceTitle}
                  </h3>
                  <p className="text-xs text-indigo-600 font-semibold mt-0.5">⏱ {app.duration}</p>
                  
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-x-6 gap-y-1 mt-3 text-xs text-slate-600">
                    <p><strong>Name:</strong> {app.fullName}</p>
                    <p><strong>Email:</strong> {app.email}</p>
                    <p><strong>Date:</strong> {app.date}</p>
                    <p><strong>Time Slot:</strong> <span className="text-indigo-600 font-medium">{app.timeSlot}</span></p>
                  </div>
                </div>
              </div>

              {/* Action Buttons Panel */}
              <div className="flex sm:flex-col items-end justify-between border-t sm:border-t-0 pt-3 sm:pt-0 border-slate-100">
                <span className="text-[10px] uppercase font-bold tracking-wider px-2 py-0.5 bg-emerald-50 text-emerald-700 border border-emerald-200 rounded sm:mb-4">
                  Confirmed
                </span>
                <button
                  onClick={() => handleCancel(app.id)}
                  className="text-xs font-semibold text-rose-600 hover:text-rose-800 p-2 hover:bg-rose-50 rounded-lg transition-colors focus:outline-none focus:ring-2 focus:ring-rose-500"
                >
                  Cancel Booking
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </main>
  );
}