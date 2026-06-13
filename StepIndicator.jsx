import React from 'react';

/**
 * StepIndicator Component
 * Renders a visual progress flow bar showing steps 1, 2, and 3.
 * 
 * Props:
 * - currentStep: Number (1, 2, or 3) indicating the active form section.
 */
export default function StepIndicator({ currentStep }) {
  const steps = [
    { number: 1, label: 'Personal Details' },
    { number: 2, label: 'Select Schedule' },
    { number: 3, label: 'Confirm Preview' }
  ];

  return (
    <div className="w-full max-w-xl mx-auto px-4 py-4" aria-label="Booking Progress">
      <div className="flex items-center justify-between relative">
        {/* Horizontal background track line */}
        <div className="absolute left-0 right-0 top-1/2 -translate-y-1/2 h-0.5 bg-slate-200 z-0"></div>

        {/* Dynamic active colored progress line overlay */}
        <div 
          className="absolute left-0 top-1/2 -translate-y-1/2 h-0.5 bg-indigo-600 transition-all duration-300 z-0"
          style={{ width: `${((currentStep - 1) / (steps.length - 1)) * 100}%` }}
        ></div>

        {/* Circular progress indicators */}
        {steps.map((step) => {
          const isCompleted = currentStep > step.number;
          const isActive = currentStep === step.number;

          return (
            <div key={step.number} className="flex flex-col items-center z-10 relative">
              {/* Step circle */}
              <div 
                className={`w-9 h-9 rounded-full flex items-center justify-center font-semibold text-sm transition-all duration-300 border-2 ${
                  isCompleted 
                    ? 'bg-indigo-600 border-indigo-600 text-white shadow-sm' 
                    : isActive 
                    ? 'bg-white border-indigo-600 text-indigo-600 shadow-md ring-4 ring-indigo-50' 
                    : 'bg-white border-slate-200 text-slate-400'
                }`}
              >
                {isCompleted ? '✓' : step.number}
              </div>
              
              {/* Step name text below */}
              <span 
                className={`text-xs mt-2 font-medium tracking-wide hidden sm:block ${
                  isActive ? 'text-indigo-600 font-semibold' : isCompleted ? 'text-slate-700' : 'text-slate-400'
                }`}
              >
                {step.label}
              </span>
            </div>
          );
        })}
      </div>
      
      {/* Mobile step details display (alternative to hidden labels on small screens) */}
      <div className="text-center sm:hidden mt-3">
        <span className="text-xs font-semibold text-indigo-600 uppercase tracking-widest">
          Step {currentStep} of 3: {steps[currentStep - 1].label}
        </span>
      </div>
    </div>
  );
}
