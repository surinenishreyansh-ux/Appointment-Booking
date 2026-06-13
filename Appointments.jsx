import React from 'react';
import { useNavigate } from 'react-router-dom';
import AppointmentCard from '../components/AppointmentCard';

export default function Appointments() {
  const navigate = useNavigate();

  // Expanded set of mock appointment categories
  const appointmentsData = [
    {
      id: 'doctor',
      title: 'Doctor Consultation',
      duration: '30 mins',
      slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      description: 'Consult with our campus healthcare specialist for medical advice, prescription renewals, or checkups.',
      icon: '🩺'
    },
    {
      id: 'career',
      title: 'Career Guidance',
      duration: '45 mins',
      slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      description: 'Talk to an experienced counselor to review your resume, practice interviews, and chart your career path.',
      icon: '💼'
    },
    {
      id: 'gym',
      title: 'Gym Trainer Session',
      duration: '60 mins',
      slots: ['09:00 AM', '11:00 AM', '4:00 PM', '06:00 PM'],
      description: 'Work out with a certified fitness trainer to design a customized exercise routine and nutrition protocol.',
      icon: '🏋️'
    },
    {
      id: 'college',
      title: 'College Counselling',
      duration: '50 mins',
      slots: ['10:00 AM', '11:00 AM', '2:00 PM', '4:00 PM'],
      description: 'Discuss academic planning, course registration, credit transfers, and college application requirements.',
      icon: '🎓'
    },
    {
      id: 'tech',
      title: 'IT Tech Support',
      duration: '30 mins',
      slots: ['09:30 AM', '11:30 AM', '1:30 PM', '3:30 PM'],
      description: 'Troubleshoot software issues, recover campus account credentials, or get configuration help for your devices.',
      icon: '💻'
    },
    {
      id: 'finance',
      title: 'Financial Advising',
      duration: '45 mins',
      slots: ['10:00 AM', '01:00 PM', '3:00 PM'],
      description: 'Get guidance on managing student budgeting, tuition payment planning, scholarship metrics, and funding resources.',
      icon: '💰'
    },
    {
      id: 'legal',
      title: 'Legal Consultation',
      duration: '45 mins',
      slots: ['11:00 AM', '02:30 PM', '04:30 PM'],
      description: 'Access confidential legal aid clinics addressing student housing leases, agreements, and general consultation.',
      icon: '⚖️'
    }
  ];

  const handleSelectBooking = (appointment) => {
    navigate('/booking', { state: { appointment } });
  };

  return (
    <main className="max-w-6xl mx-auto px-4 py-8 sm:py-12">
      
      <div className="text-center mb-10">
        <h1 className="text-2xl sm:text-3xl font-black text-slate-800 tracking-tight">
          Select an Appointment
        </h1>
        <p className="text-sm text-slate-500 mt-1 max-w-lg mx-auto">
          Choose a specialized counseling or consulting service from the options below to begin reservation.
        </p>
      </div>

      {/* Grid containing cards updated for scaling flex/grid arrays */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 max-w-6xl mx-auto">
        {appointmentsData.map((appointment) => (
          <div key={appointment.id}>
            <AppointmentCard 
              appointment={appointment} 
              onBook={handleSelectBooking} 
            />
          </div>
        ))}
      </div>

      <div className="max-w-xl mx-auto mt-12 p-4 bg-slate-50 border border-slate-200/60 rounded-xl text-center">
        <p className="text-xs text-slate-500">
          Need a custom request not listed here? Please contact the coordinator at support@bookingsystem.local
        </p>
      </div>

    </main>
  );
}