import { FaClock, FaInfoCircle, FaHome, FaCalendarCheck } from 'react-icons/fa';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { academyInfo } from '../../data/academyInfo';

export const ScheduleOverview = () => {
  const scheduleData = [
    { day: 'Monday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Tuesday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Wednesday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Thursday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Friday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Saturday', hours: '8:00 AM – 7:00 PM' },
    { day: 'Sunday', hours: '1:00 PM – 6:00 PM' },
  ];

  const notes = [
    {
      icon: FaCalendarCheck,
      text: 'Lessons are by appointment only. Contact us to schedule.',
    },
    {
      icon: FaClock,
      text: 'Session duration: typically 45-60 minutes per class',
    },
    {
      icon: FaInfoCircle,
      text: 'We accommodate your preferred time within operating hours',
    },
    {
      icon: FaHome,
      text: 'Home lessons can be scheduled outside standard hours — inquire via WhatsApp',
    },
  ];

  return (
    <section className="py-16 bg-wave">
      <div className="container mx-auto px-4 sm:px-6 lg:px-8">
        <AnimatedSection>
          <SectionHeading
            label="Operating Hours"
            title="Our Schedule"
            subtitle={`Located at ${academyInfo.locatedIn}, ${academyInfo.address.locality}`}
          />
        </AnimatedSection>

        <div className="max-w-4xl mx-auto">
          <AnimatedSection delay={0.1}>
            {/* Schedule Table */}
            <div className="bg-white rounded-2xl shadow-lg overflow-hidden mb-8">
              <div className="bg-ocean text-white px-6 py-4">
                <h3 className="font-outfit font-semibold text-lg flex items-center gap-2">
                  <FaClock />
                  Weekly Schedule
                </h3>
              </div>
              <div className="divide-y divide-slate-100">
                {scheduleData.map((item, index) => (
                  <div
                    key={item.day}
                    className={`flex justify-between items-center px-6 py-4 ${
                      index === 6 ? 'bg-cyan/5' : ''
                    }`}
                  >
                    <span
                      className={`font-medium ${
                        index === 6 ? 'text-cyan-dark' : 'text-charcoal'
                      }`}
                    >
                      {item.day}
                    </span>
                    <span
                      className={`${
                        index === 6 ? 'text-cyan font-medium' : 'text-slate'
                      }`}
                    >
                      {item.hours}
                    </span>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>

          {/* Notes */}
          <AnimatedSection delay={0.2}>
            <div className="bg-white rounded-2xl shadow-lg p-6">
              <h3 className="font-outfit font-semibold text-lg text-ocean mb-4">
                Important Notes
              </h3>
              <div className="space-y-4">
                {notes.map((note, index) => (
                  <div key={index} className="flex items-start gap-3">
                    <div className="w-8 h-8 bg-cyan/10 rounded-full flex items-center justify-center flex-shrink-0">
                      <note.icon className="text-cyan text-sm" />
                    </div>
                    <p className="text-slate text-sm leading-relaxed pt-1">
                      {note.text}
                    </p>
                  </div>
                ))}
              </div>
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
