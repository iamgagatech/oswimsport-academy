import { useState } from 'react';
import { useForm } from 'react-hook-form';
import { FaSpinner, FaPaperPlane } from 'react-icons/fa';
import toast from 'react-hot-toast';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { ContactFormData } from '../../types';

export const ContactForm = () => {
  const [isSubmitting, setIsSubmitting] = useState(false);

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm<ContactFormData>();

  const subjects = [
    'General Inquiry',
    'Program Information',
    'Pricing & Packages',
    'Schedule Availability',
    'Home Lessons',
    'Aquagym',
    'Group Booking',
    'Feedback',
    'Partnership',
  ];

  const onSubmit = async (data: ContactFormData) => {
    setIsSubmitting(true);

    // Simulate API call
    await new Promise((resolve) => setTimeout(resolve, 1500));

    console.log('Form submitted:', data);

    toast.success('Message sent! Coach Olumide will respond within hours.', {
      duration: 5000,
      style: {
        background: '#0C4A6E',
        color: '#fff',
      },
      iconTheme: {
        primary: '#06B6D4',
        secondary: '#fff',
      },
    });

    setIsSubmitting(false);
    reset();
  };

  const inputClasses =
    'w-full px-4 py-3 border border-slate-200 rounded-xl focus:ring-2 focus:ring-cyan focus:border-cyan outline-none transition-all duration-200 text-charcoal';
  const labelClasses = 'block text-sm font-medium text-charcoal mb-1.5';
  const errorClasses = 'text-red-500 text-xs mt-1';

  return (
    <AnimatedSection>
      <div className="bg-white rounded-2xl shadow-lg p-6 md:p-8">
        <SectionHeading
          title="Send Us a Message"
          subtitle="We'll get back to you within hours"
          align="left"
          showWave={false}
          className="mb-6"
        />

        <form onSubmit={handleSubmit(onSubmit)} className="space-y-5">
          <div>
            <label className={labelClasses}>
              Full Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              {...register('name', { required: 'Name is required' })}
              className={inputClasses}
              placeholder="Your full name"
            />
            {errors.name && <p className={errorClasses}>{errors.name.message}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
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
              {errors.email && <p className={errorClasses}>{errors.email.message}</p>}
            </div>

            <div>
              <label className={labelClasses}>Phone (Optional)</label>
              <input
                type="tel"
                {...register('phone')}
                className={inputClasses}
                placeholder="+234 XXX XXX XXXX"
              />
            </div>
          </div>

          <div>
            <label className={labelClasses}>
              Subject <span className="text-red-500">*</span>
            </label>
            <select
              {...register('subject', { required: 'Please select a subject' })}
              className={inputClasses}
            >
              <option value="">Select a subject...</option>
              {subjects.map((subject) => (
                <option key={subject} value={subject}>
                  {subject}
                </option>
              ))}
            </select>
            {errors.subject && <p className={errorClasses}>{errors.subject.message}</p>}
          </div>

          <div>
            <label className={labelClasses}>
              Message <span className="text-red-500">*</span>
            </label>
            <textarea
              {...register('message', {
                required: 'Message is required',
                minLength: { value: 10, message: 'Message must be at least 10 characters' },
              })}
              className={`${inputClasses} resize-none`}
              rows={5}
              placeholder="How can we help you?"
            />
            {errors.message && <p className={errorClasses}>{errors.message.message}</p>}
          </div>

          <button
            type="submit"
            disabled={isSubmitting}
            className="w-full bg-ocean text-white font-outfit font-semibold rounded-full py-4 text-lg hover:bg-ocean-dark transition-colors disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2"
          >
            {isSubmitting ? (
              <>
                <FaSpinner className="animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <FaPaperPlane />
                Send Message
              </>
            )}
          </button>
        </form>
      </div>
    </AnimatedSection>
  );
};
