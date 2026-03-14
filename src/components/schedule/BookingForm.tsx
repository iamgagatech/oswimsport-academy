import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaSpinner } from 'react-icons/fa';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { BookingConfirmation } from './BookingConfirmation';

interface BookingFormValues {
  program: string;
  sessions: string;
  preferredSchedule: string;
  studentName: string;
  studentAge: number;
  parentName: string;
  email: string;
  phone: string;
  experience: string;
  waterFears: string;
  specialRequirements: string;
  termsAccepted: boolean;
}

export const BookingForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);
  const [showConfirmation, setShowConfirmation] = useState(false);
  const [submittedData, setSubmittedData] = useState<BookingFormValues | undefined>();

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<BookingFormValues>();

  const programs = [
    'Kids Swimming (Ages 4-12)',
    'Teen Swimming (Ages 13-17)',
    'Adult Beginner (18+)',
    'Adult Advanced',
    'Private 1-on-1 Session',
    'Group Class',
    'Aquagym',
    'Private Home Lesson',
  ];

  const sessionOptions = [
    '8 sessions (Starter)',
    '16 sessions (Standard)',
    '24 sessions (Premium)',
    'Custom / Not Sure',
  ];

  const scheduleOptions = [
    'Weekday Mornings (8AM-12PM)',
    'Weekday Afternoons (12PM-4PM)',
    'Weekday Evenings (4PM-7PM)',
    'Saturday',
    'Sunday',
    'Flexible',
  ];

  const experienceLevels = [
    'Complete Beginner',
    'Some Experience',
    'Intermediate',
    'Advanced',
  ];

  const fearLevels = [
    'None',
    'Mild Nervousness',
    'Moderate Fear',
    'Strong Phobia',
  ];

  const onSubmit = async (data: BookingFormValues) => {
    setIsSubmitting(true);
    
    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));
    
    setSubmittedData(data);
    setShowConfirmation(true);
    setIsSubmitting(false);
    reset();
  };

  const inputClasses =
    'w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan focus:border-cyan outline-none transition-all duration-200 text-charcoal';
  const labelClasses = 'block text-sm font-medium text-charcoal mb-1.5';
  const errorClasses = 'text-red-500 text-xs mt-1';

  return (
    <>
      <AnimatedSection delay={0.1}>
        <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
          <SectionHeading
            title="Lesson Inquiry Form"
            align="left"
            showWave={false}
            className="mb-8"
          />

          <form onSubmit={handleSubmit(onSubmit)} className="space-y-8">
            {/* Program Selection */}
            <div className="space-y-4">
              <h3 className="font-outfit font-semibold text-ocean border-b border-slate-100 pb-2">
                Program Selection
              </h3>
              
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>
                    Program Type <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('program', { required: 'Please select a program' })}
                    className={inputClasses}
                  >
                    <option value="">Select a program...</option>
                    {programs.map((program) => (
                      <option key={program} value={program}>
                        {program}
                      </option>
                    ))}
                  </select>
                  {errors.program && (
                    <p className={errorClasses}>{errors.program.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClasses}>
                    Number of Sessions <span className="text-red-500">*</span>
                  </label>
                  <select
                    {...register('sessions', { required: 'Please select sessions' })}
                    className={inputClasses}
                  >
                    <option value="">Select sessions...</option>
                    {sessionOptions.map((option) => (
                      <option key={option} value={option}>
                        {option}
                      </option>
                    ))}
                  </select>
                  {errors.sessions && (
                    <p className={errorClasses}>{errors.sessions.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className={labelClasses}>Preferred Schedule</label>
                <select {...register('preferredSchedule')} className={inputClasses}>
                  <option value="">Select preferred time...</option>
                  {scheduleOptions.map((option) => (
                    <option key={option} value={option}>
                      {option}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Student Information */}
            <div className="space-y-4">
              <h3 className="font-outfit font-semibold text-ocean border-b border-slate-100 pb-2">
                Student Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>
                    Student Full Name <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="text"
                    {...register('studentName', { required: 'Name is required' })}
                    className={inputClasses}
                    placeholder="Enter full name"
                  />
                  {errors.studentName && (
                    <p className={errorClasses}>{errors.studentName.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClasses}>
                    Student Age <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="number"
                    {...register('studentAge', {
                      required: 'Age is required',
                      min: { value: 3, message: 'Minimum age is 3' },
                      max: { value: 99, message: 'Please enter a valid age' },
                    })}
                    className={inputClasses}
                    placeholder="Enter age"
                    min={3}
                  />
                  {errors.studentAge && (
                    <p className={errorClasses}>{errors.studentAge.message}</p>
                  )}
                </div>
              </div>

              <div>
                <label className={labelClasses}>
                  Parent/Guardian Name
                  <span className="text-slate text-xs ml-1">(If student is under 18)</span>
                </label>
                <input
                  type="text"
                  {...register('parentName')}
                  className={inputClasses}
                  placeholder="Enter parent/guardian name"
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>
                    Email <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="email"
                    {...register('email', {
                      required: 'Email is required',
                      pattern: {
                        value: /^[A-Z0-9._%+-]+@[A-Z0-9.-]+\.[A-Z]{2,}$/i,
                        message: 'Invalid email address',
                      },
                    })}
                    className={inputClasses}
                    placeholder="your@email.com"
                  />
                  {errors.email && (
                    <p className={errorClasses}>{errors.email.message}</p>
                  )}
                </div>

                <div>
                  <label className={labelClasses}>
                    Phone / WhatsApp <span className="text-red-500">*</span>
                  </label>
                  <input
                    type="tel"
                    {...register('phone', { required: 'Phone number is required' })}
                    className={inputClasses}
                    placeholder="+234 812 XXX XXXX"
                  />
                  {errors.phone && (
                    <p className={errorClasses}>{errors.phone.message}</p>
                  )}
                </div>
              </div>
            </div>

            {/* Additional Information */}
            <div className="space-y-4">
              <h3 className="font-outfit font-semibold text-ocean border-b border-slate-100 pb-2">
                Additional Information
              </h3>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                <div>
                  <label className={labelClasses}>Swimming Experience</label>
                  <select {...register('experience')} className={inputClasses}>
                    <option value="">Select experience level...</option>
                    {experienceLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>

                <div>
                  <label className={labelClasses}>
                    Any Water Fears?
                    <span className="text-slate text-xs ml-1">(Helps coach prepare)</span>
                  </label>
                  <select {...register('waterFears')} className={inputClasses}>
                    <option value="">Select...</option>
                    {fearLevels.map((level) => (
                      <option key={level} value={level}>
                        {level}
                      </option>
                    ))}
                  </select>
                </div>
              </div>

              <div>
                <label className={labelClasses}>Special Requirements</label>
                <textarea
                  {...register('specialRequirements')}
                  className={`${inputClasses} resize-none`}
                  rows={3}
                  placeholder="Special needs, medical conditions, specific goals, preferred pool location for home lessons..."
                />
              </div>
            </div>

            {/* Terms */}
            <div className="flex items-start gap-3">
              <input
                type="checkbox"
                id="termsAccepted"
                {...register('termsAccepted', {
                  required: 'Please accept the terms to continue',
                })}
                className="w-5 h-5 mt-0.5 text-cyan border-slate-300 rounded focus:ring-cyan"
              />
              <label htmlFor="termsAccepted" className="text-sm text-slate">
                I understand lessons are by appointment and will be confirmed via
                phone/WhatsApp
              </label>
            </div>
            {errors.termsAccepted && (
              <p className={errorClasses}>{errors.termsAccepted.message}</p>
            )}

            {/* Submit */}
            <button
              type="submit"
              disabled={isSubmitting}
              className="w-full bg-cyan text-white font-outfit font-semibold rounded-full py-4 text-lg hover:bg-cyan-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
            >
              {isSubmitting ? (
                <>
                  <FaSpinner className="animate-spin" />
                  Submitting...
                </>
              ) : (
                'Submit Inquiry'
              )}
            </button>
          </form>
        </div>
      </AnimatedSection>

      <BookingConfirmation
        isOpen={showConfirmation}
        onClose={() => setShowConfirmation(false)}
        formData={submittedData}
      />
    </>
  );
};
