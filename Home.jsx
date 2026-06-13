import React from 'react';
import { useNavigate } from 'react-router-dom';

/**
 * Home Page Component
 * Renders the landing screen with the title, description, and primary CTA.
 * Fully responsive and visually clean.
 */
export default function Home() {
  const navigate = useNavigate();

  return (
    <main className="max-w-4xl mx-auto px-4 py-12 sm:py-16 text-center">
      {/* Hero Container */}
      <div className="bg-white border border-slate-200 rounded-2xl p-8 sm:p-12 shadow-sm">
        
        {/* Academic / Student Project Badge */}
        <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-semibold bg-indigo-50 text-indigo-700 mb-6 border border-indigo-100">
          <span>🎓</span> Academic Web Project
        </div>

        {/* Project Title */}
        <h1 className="text-3xl sm:text-4xl lg:text-5xl font-black text-slate-800 tracking-tight leading-none mb-4">
          Appointment Booking System
        </h1>

        {/* Description */}
        <p className="text-slate-600 text-base sm:text-lg max-w-xl mx-auto mb-8 leading-relaxed">
          Welcome! This is a simple, lightweight React front-end application built for booking academic, consultation, training, or wellness appointments.
        </p>

        {/* Dynamic Key Features List (Minimalistic Grid) */}
        <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 max-w-2xl mx-auto mb-10 text-left">
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
            <span className="text-lg block mb-1">⏱️</span>
            <h3 className="font-bold text-slate-800 text-sm">Flexible Durations</h3>
            <p className="text-xs text-slate-500 mt-0.5">30-60 mins depending on category selection.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
            <span className="text-lg block mb-1">📅</span>
            <h3 className="font-bold text-slate-800 text-sm">Custom Slots</h3>
            <p className="text-xs text-slate-500 mt-0.5">Choose morning or afternoon slots easily.</p>
          </div>
          <div className="bg-slate-50 border border-slate-200/60 p-4 rounded-xl">
            <span className="text-lg block mb-1">📋</span>
            <h3 className="font-bold text-slate-800 text-sm">3-Step Flow</h3>
            <p className="text-xs text-slate-500 mt-0.5">Simple form validation, preview, and receipt.</p>
          </div>
        </div>

        {/* Call to Action Button */}
        <div>
          <button
            onClick={() => navigate('/appointments')}
            className="inline-flex items-center gap-2 bg-indigo-600 hover:bg-indigo-700 text-white font-semibold text-base py-3 px-8 rounded-xl shadow transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-95"
            aria-label="Book a new appointment now"
          >
            <span>Book Appointment</span>
            <span aria-hidden="true">→</span>
          </button>
        </div>

      </div>
    </main>
  );
}
