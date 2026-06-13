import React from 'react';

/**
 * BookingForm Component
 * Renders the input fields, date picker, dropdowns, or preview summaries based on the active step.
 * 
 * Props:
 * - step: Number (1 | 2 | 3) indicating the active form view.
 * - formData: Object containing current values of name, email, phone, date, timeSlot.
 * - errors: Object containing validation error strings.
 * - appointment: Object representing the selected service/appointment.
 * - onChange: Handler function to update field state on keystroke.
 * - onNext: Function to navigate to the next step.
 * - onBack: Function to navigate to the previous step.
 * - onSubmit: Function to trigger booking simulation on final step.
 */
export default function BookingForm({
  step,
  formData,
  errors,
  appointment,
  onChange,
  onNext,
  onBack,
  onSubmit
}) {
  
  // Destructure selected appointment metadata
  const appointmentTitle = appointment?.title || 'Appointment';

  return (
    <form onSubmit={(e) => e.preventDefault()} className="bg-white border border-slate-200 rounded-xl p-6 sm:p-8 shadow-sm">
      
      {/* -------------------- STEP 1: PERSONAL DETAILS -------------------- */}
      {step === 1 && (
        <div className="space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-800">Personal Details</h2>
            <p className="text-xs text-slate-500">Please enter your basic information so we can register the slot.</p>
          </div>

          {/* Full Name Input */}
          <div>
            <label htmlFor="fullName" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Full Name <span className="text-rose-500">*</span>
            </label>
            <input
              type="text"
              id="fullName"
              name="fullName"
              value={formData.fullName}
              onChange={onChange}
              placeholder="e.g. John Doe"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                errors.fullName 
                  ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500 focus:border-rose-500' 
                  : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
              aria-required="true"
              aria-describedby={errors.fullName ? "fullName-error" : undefined}
            />
            {errors.fullName && (
              <span id="fullName-error" className="block text-xs font-medium text-rose-600 mt-1.5" role="alert">
                ⚠️ {errors.fullName}
              </span>
            )}
          </div>

          {/* Email Input */}
          <div>
            <label htmlFor="email" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Email Address <span className="text-rose-500">*</span>
            </label>
            <input
              type="email"
              id="email"
              name="email"
              value={formData.email}
              onChange={onChange}
              placeholder="john.doe@example.com"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                errors.email 
                  ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500 focus:border-rose-500' 
                  : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
              aria-required="true"
              aria-describedby={errors.email ? "email-error" : undefined}
            />
            {errors.email && (
              <span id="email-error" className="block text-xs font-medium text-rose-600 mt-1.5" role="alert">
                ⚠️ {errors.email}
              </span>
            )}
          </div>

          {/* Phone Number Input */}
          <div>
            <label htmlFor="phone" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Phone Number <span className="text-rose-500">*</span>
            </label>
            <input
              type="tel"
              id="phone"
              name="phone"
              value={formData.phone}
              onChange={onChange}
              placeholder="e.g. 9876543210"
              className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                errors.phone 
                  ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500 focus:border-rose-500' 
                  : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
              aria-required="true"
              aria-describedby={errors.phone ? "phone-error" : undefined}
            />
            {errors.phone && (
              <span id="phone-error" className="block text-xs font-medium text-rose-600 mt-1.5" role="alert">
                ⚠️ {errors.phone}
              </span>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 flex justify-end">
            <button
              type="button"
              onClick={onNext}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* -------------------- STEP 2: APPOINTMENT SCHEDULE -------------------- */}
      {step === 2 && (
        <div className="space-y-5">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-800">Select Date & Time</h2>
            <p className="text-xs text-slate-500">Pick an available time slot for your {appointmentTitle}.</p>
          </div>

          {/* Date Picker Input */}
          <div>
            <label htmlFor="date" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Preferred Date <span className="text-rose-500">*</span>
            </label>
            <input
              type="date"
              id="date"
              name="date"
              value={formData.date}
              onChange={onChange}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm transition-all focus:outline-none focus:ring-2 ${
                errors.date 
                  ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500 focus:border-rose-500' 
                  : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
              aria-required="true"
              aria-describedby={errors.date ? "date-error" : undefined}
            />
            {errors.date && (
              <span id="date-error" className="block text-xs font-medium text-rose-600 mt-1.5" role="alert">
                ⚠️ {errors.date}
              </span>
            )}
          </div>

          {/* Time Slot Dropdown Select */}
          <div>
            <label htmlFor="timeSlot" className="block text-sm font-semibold text-slate-700 mb-1.5">
              Available Time Slot <span className="text-rose-500">*</span>
            </label>
            <select
              id="timeSlot"
              name="timeSlot"
              value={formData.timeSlot}
              onChange={onChange}
              className={`w-full px-4 py-2.5 rounded-lg border text-sm bg-white transition-all focus:outline-none focus:ring-2 ${
                errors.timeSlot 
                  ? 'border-rose-300 bg-rose-50/50 focus:ring-rose-500 focus:border-rose-500' 
                  : 'border-slate-300 focus:ring-indigo-500 focus:border-indigo-500'
              }`}
              aria-required="true"
              aria-describedby={errors.timeSlot ? "timeSlot-error" : undefined}
            >
              <option value="">-- Choose a slot --</option>
              {appointment?.slots?.map((slot, index) => (
                <option key={index} value={slot}>
                  {slot}
                </option>
              )) || (
                <>
                  <option value="10:00 AM">10:00 AM</option>
                  <option value="11:00 AM">11:00 AM</option>
                  <option value="2:00 PM">2:00 PM</option>
                  <option value="4:00 PM">4:00 PM</option>
                </>
              )}
            </select>
            {errors.timeSlot && (
              <span id="timeSlot-error" className="block text-xs font-medium text-rose-600 mt-1.5" role="alert">
                ⚠️ {errors.timeSlot}
              </span>
            )}
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 flex justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Back
            </button>
            <button
              type="button"
              onClick={onNext}
              className="bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500 focus:ring-offset-2"
            >
              Continue
            </button>
          </div>
        </div>
      )}

      {/* -------------------- STEP 3: PREVIEW DETAILS -------------------- */}
      {step === 3 && (
        <div className="space-y-6">
          <div className="border-b border-slate-100 pb-3">
            <h2 className="text-lg font-bold text-slate-800">Review Booking Details</h2>
            <p className="text-xs text-slate-500">Double check your details before final scheduling.</p>
          </div>

          {/* Grid Layout containing summary fields */}
          <div className="bg-slate-50 rounded-xl p-5 border border-slate-100 space-y-4 text-sm">
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200/60">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Appointment Type
                </span>
                <span className="font-semibold text-indigo-700 flex items-center gap-1.5 text-base">
                  <span role="img" aria-hidden="true">{appointment?.icon || '📅'}</span> {appointmentTitle}
                </span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Duration
                </span>
                <span className="font-medium text-slate-700">⏱ {appointment?.duration || '30 mins'}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200/60">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Full Name
                </span>
                <span className="font-semibold text-slate-800">{formData.fullName}</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Email Address
                </span>
                <span className="font-medium text-slate-700">{formData.email}</span>
              </div>
            </div>

            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pb-4 border-b border-slate-200/60">
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Phone Number
                </span>
                <span className="font-medium text-slate-700">{formData.phone}</span>
              </div>
              <div>
                <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                  Selected Date
                </span>
                <span className="font-semibold text-slate-800">{formData.date}</span>
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold text-slate-400 uppercase tracking-wider mb-0.5">
                Selected Time Slot
              </span>
              <span className="inline-block bg-indigo-50 border border-indigo-100 text-indigo-700 font-bold px-3 py-1 rounded text-sm mt-1">
                ⏰ {formData.timeSlot}
              </span>
            </div>
          </div>

          {/* Warning notice explaining what happens next */}
          <div className="p-3 bg-amber-50 border border-amber-200 rounded-lg flex gap-2">
            <span className="text-lg" role="img" aria-hidden="true">💡</span>
            <p className="text-xs text-amber-800 leading-relaxed font-medium">
              Please note: Click "Confirm Booking" to process your reservation. We will simulate an automated secure verification before booking confirmation.
            </p>
          </div>

          {/* Navigation Controls */}
          <div className="pt-4 flex justify-between gap-4">
            <button
              type="button"
              onClick={onBack}
              className="border border-slate-300 hover:bg-slate-50 text-slate-700 font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
            >
              Back
            </button>
            <button
              type="button"
              onClick={onSubmit}
              className="bg-emerald-600 hover:bg-emerald-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 active:scale-[0.98]"
            >
              Confirm Booking
            </button>
          </div>
        </div>
      )}
    </form>
  );
}
