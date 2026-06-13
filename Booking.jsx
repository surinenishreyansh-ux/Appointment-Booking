import React, { useState, useEffect } from 'react';
import { useLocation, useNavigate, Link } from 'react-router-dom';
import StepIndicator from '../components/StepIndicator';
import BookingForm from '../components/BookingForm';
import StatusMessage from '../components/StatusMessage';

/**
 * Booking Page Component
 * Manages the multi-step form state, validation, loading simulation, and page redirects.
 * Strictly uses basic functional hooks (useState, useEffect).
 */
export default function Booking() {
  const location = useLocation();
  const navigate = useNavigate();

  // Retrieve selected appointment passed from the Appointments Selection Page
  const selectedAppointment = location.state?.appointment || null;

  // Step state: 1, 2, or 3
  const [step, setStep] = useState(1);

  // Controlled form inputs state
  const [formData, setFormData] = useState({
    fullName: '',
    email: '',
    phone: '',
    date: '',
    timeSlot: ''
  });

  // Validation errors state
  const [errors, setErrors] = useState({});

  // Loading simulation state
  const [isLoading, setIsLoading] = useState(false);

  // Safeguard: Redirect if no appointment selected
  // This handles direct browser access to "/booking" cleanly.
  useEffect(() => {
    if (!selectedAppointment && !isLoading) {
      // We don't throw an error, we will just render a fallback helper in JSX below
      console.log("No selected appointment found in navigation state.");
    }
  }, [selectedAppointment, isLoading]);

  /**
   * Handle generic input change event
   * Clears corresponding error message dynamically upon typing
   */
  const handleInputChange = (e) => {
    const { name, value } = e.target;
    setFormData((prev) => ({
      ...prev,
      [name]: value
    }));

    // Clear error for this field
    if (errors[name]) {
      setErrors((prev) => ({
        ...prev,
        [name]: ''
      }));
    }
  };

  /**
   * Validate Form Fields based on the current step
   */
  const validateStep = () => {
    const currentErrors = {};

    if (step === 1) {
      // Step 1: Personal Details validations
      if (!formData.fullName.trim()) {
        currentErrors.fullName = 'Full Name is required';
      }
      
      if (!formData.email.trim()) {
        currentErrors.email = 'Email address is required';
      } else {
        // Simple regex matching basic standard email patterns
        const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
        if (!emailRegex.test(formData.email)) {
          currentErrors.email = 'Please enter a valid email address';
        }
      }

      if (!formData.phone.trim()) {
        currentErrors.phone = 'Phone Number is required';
      }
    }

    if (step === 2) {
      // Step 2: Date & Time validations
      if (!formData.date) {
        currentErrors.date = 'Preferred Date is required';
      } else {
        // Ensure the date is not in the past
        const selectedDate = new Date(formData.date);
        const today = new Date();
        // Reset hours/minutes for comparison
        today.setHours(0, 0, 0, 0);
        selectedDate.setHours(0, 0, 0, 0);

        if (selectedDate < today) {
          currentErrors.date = 'Date cannot be in the past';
        }
      }

      if (!formData.timeSlot) {
        currentErrors.timeSlot = 'Please select a time slot';
      }
    }

    setErrors(currentErrors);
    // Return true if there are no errors in currentErrors object
    return Object.keys(currentErrors).length === 0;
  };

  /**
   * Progress to next form step
   */
  const handleNextStep = () => {
    if (validateStep()) {
      setStep((prev) => prev + 1);
    }
  };

  /**
   * Return to previous form step
   */
  const handleBackStep = () => {
    setStep((prev) => prev - 1);
  };

  /**
   * Handle final submission and async simulation
   */
  const handleConfirmBooking = () => {
    setIsLoading(true);

    // Simulate API call using setTimeout for exactly 2 seconds (2000ms)
    setTimeout(() => {
      setIsLoading(false);

      // Consolidate final booking records
      const finalBookingDetails = {
        userName: formData.fullName,
        appointmentName: selectedAppointment.title,
        date: formData.date,
        time: formData.timeSlot
      };

      // Redirect to Confirmation Page passing final parameters
      navigate('/confirmation', { state: { bookingDetails: finalBookingDetails } });
    }, 2000);
  };

  // ----- RENDER SCENE 1: NO APPOINTMENT CHOSEN (FALLBACK) -----
  if (!selectedAppointment) {
    return (
      <main className="max-w-md mx-auto px-4 py-16 text-center">
        <div className="bg-white border border-slate-200 rounded-xl p-8 shadow-sm">
          <span className="text-4xl block mb-4" role="img" aria-hidden="true">⚠️</span>
          <h2 className="font-bold text-slate-800 text-lg mb-2">No Appointment Selected</h2>
          <p className="text-slate-600 text-sm mb-6 leading-relaxed">
            You must choose a category from the selection page before filling out the registration form.
          </p>
          <Link 
            to="/appointments" 
            className="inline-block bg-indigo-600 hover:bg-indigo-700 text-white font-semibold py-2.5 px-6 rounded-lg text-sm transition-colors focus:outline-none focus:ring-2 focus:ring-indigo-500"
          >
            Choose Appointment
          </Link>
        </div>
      </main>
    );
  }

  // ----- RENDER SCENE 2: LOADING SIMULATION STATE -----
  if (isLoading) {
    return (
      <main className="max-w-md mx-auto px-4 py-24">
        {/* Uses StatusMessage showing loading and spinner */}
        <StatusMessage 
          type="loading" 
          message="Booking your appointment... Please wait." 
        />
      </main>
    );
  }

  // ----- RENDER SCENE 3: STANDARD MULTI-STEP RENDER -----
  return (
    <main className="max-w-3xl mx-auto px-4 py-8 sm:py-12">
      
      {/* Step Progress Line */}
      <StepIndicator currentStep={step} />

      {/* Selected Appointment Visual Label Indicator */}
      <div className="max-w-xl mx-auto mb-6 text-center">
        <span className="inline-block bg-indigo-50 text-indigo-700 font-semibold px-3 py-1 rounded-full text-xs border border-indigo-100">
          Booking for: <span className="font-bold">{selectedAppointment.title}</span>
        </span>
      </div>

      {/* Main Multi-Step Form Wrapper Container */}
      <div className="max-w-xl mx-auto">
        <BookingForm
          step={step}
          formData={formData}
          errors={errors}
          appointment={selectedAppointment}
          onChange={handleInputChange}
          onNext={handleNextStep}
          onBack={handleBackStep}
          onSubmit={handleConfirmBooking}
        />
      </div>

    </main>
  );
}
