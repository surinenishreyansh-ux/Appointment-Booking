import React from 'react';

/**
 * AppointmentCard Component
 * Displays specific appointment details (Title, Duration, Slots) and an action button.
 * 
 * Props:
 * - appointment: Object containing id, title, duration, slots, description, icon.
 * - onBook: Callback function triggered when the user clicks "Book Now".
 */
export default function AppointmentCard({ appointment, onBook }) {
  // Destructure appointment fields for cleaner code
  const { title, duration, slots, description, icon } = appointment;

  return (
    <div className="bg-white border border-slate-200 rounded-xl p-6 shadow-sm hover:shadow-md hover:border-indigo-200 transition-all flex flex-col justify-between h-full">
      <div>
        {/* Visual Icon & Title Group */}
        <div className="flex items-center gap-3 mb-4">
          <span className="text-3xl p-2 bg-indigo-50 rounded-lg" role="img" aria-label={title}>
            {icon || '📅'}
          </span>
          <div>
            <h3 className="font-semibold text-slate-800 text-lg leading-tight">{title}</h3>
            <span className="inline-block text-xs font-medium text-indigo-600 bg-indigo-50 px-2 py-0.5 rounded-full mt-1">
              ⏱ {duration}
            </span>
          </div>
        </div>

        {/* Short Description */}
        <p className="text-slate-600 text-sm mb-5 leading-relaxed">
          {description}
        </p>

        {/* Available Time Slots Sub-section */}
        <div className="mb-6">
          <h4 className="text-xs font-semibold text-slate-400 uppercase tracking-wider mb-2">
            Available Slots Today
          </h4>
          <div className="flex flex-wrap gap-1.5">
            {slots.map((slot, index) => (
              <span 
                key={index} 
                className="text-xs text-slate-600 bg-slate-100 px-2.5 py-1 rounded font-medium border border-slate-200"
              >
                {slot}
              </span>
            ))}
          </div>
        </div>
      </div>

      {/* Action Button - Book Now */}
      <button
        onClick={() => onBook(appointment)}
        className="w-full bg-indigo-600 hover:bg-indigo-700 text-white font-medium py-2.5 px-4 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2 active:scale-[0.98]"
        aria-label={`Book ${title} now`}
      >
        Book Now
      </button>
    </div>
  );
}
