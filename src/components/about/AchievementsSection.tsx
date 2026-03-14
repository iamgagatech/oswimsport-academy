import { useEffect, useState } from 'react';
import { FiStar, FiUsers, FiClock, FiThumbsUp, FiTarget } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { useInView } from 'react-intersection-observer';

const stats = [
  {
    icon: FiUsers,
    value: 500,
    suffix: '+',
    label: 'Students Trained',
  },
  {
    icon: FiStar,
    value: 4.9,
    suffix: '★',
    label: 'Google Rating',
    isDecimal: true,
  },
  {
    icon: FiClock,
    value: 15,
    suffix: '+',
    label: 'Years Experience',
  },
  {
    icon: FiThumbsUp,
    value: 64,
    suffix: '',
    label: 'Five-Star Reviews',
  },
];

const achievements = [
  'Win school swimming medals and competitions',
  'Overcome lifelong water phobias',
  'Complete full certification programs',
  'Teach their own family members to swim',
  'Enjoy beach and pool vacations confidently for the first time',
  'Develop swimming as a lifelong fitness habit',
];

const StatCard = ({
  icon: Icon,
  value,
  suffix,
  label,
  isDecimal,
  delay,
}: {
  icon: typeof FiUsers;
  value: number;
  suffix: string;
  label: string;
  isDecimal?: boolean;
  delay: number;
}) => {
  const [ref, inView] = useInView({ triggerOnce: true, threshold: 0.5 });
  const [count, setCount] = useState(0);

  useEffect(() => {
    if (inView) {
      const duration = 2000;
      const steps = 60;
      const increment = value / steps;
      let current = 0;
      const timer = setInterval(() => {
        current += increment;
        if (current >= value) {
          setCount(value);
          clearInterval(timer);
        } else {
          setCount(isDecimal ? Math.round(current * 10) / 10 : Math.floor(current));
        }
      }, duration / steps);
      return () => clearInterval(timer);
    }
  }, [inView, value, isDecimal]);

  return (
    <AnimatedSection delay={delay} direction="up">
      <div
        ref={ref}
        className="text-center p-6 bg-white/10 backdrop-blur rounded-xl"
      >
        <div className="w-14 h-14 mx-auto mb-4 rounded-full bg-white/10 flex items-center justify-center">
          <Icon className="w-7 h-7 text-amber" />
        </div>
        <p className="font-outfit font-bold text-4xl md:text-5xl text-white mb-2">
          {isDecimal ? count.toFixed(1) : count}
          {suffix}
        </p>
        <p className="text-sm text-white/70">{label}</p>
      </div>
    </AnimatedSection>
  );
};

export const AchievementsSection = () => {
  return (
    <section className="py-16 md:py-24 bg-ocean text-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionHeading
            label="Track Record"
            title="Our Achievements"
            subtitle="Numbers that reflect our commitment to excellence"
            theme="dark"
          />
        </AnimatedSection>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4 md:gap-6 mt-12">
          {stats.map((stat, index) => (
            <StatCard
              key={stat.label}
              {...stat}
              delay={index * 0.1}
            />
          ))}
        </div>

        {/* Achievement List */}
        <AnimatedSection delay={0.5}>
          <div className="mt-16 bg-white/5 backdrop-blur rounded-2xl p-8">
            <h3 className="font-outfit font-bold text-xl text-white mb-6 text-center">
              Our Students Have Gone On To:
            </h3>
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
              {achievements.map((achievement, index) => (
                <div
                  key={index}
                  className="flex items-center gap-3 bg-white/5 rounded-lg px-4 py-3"
                >
                  <div className="w-8 h-8 rounded-full bg-amber/20 flex items-center justify-center flex-shrink-0">
                    <FiTarget className="w-4 h-4 text-amber" />
                  </div>
                  <span className="text-sm text-white/90">{achievement}</span>
                </div>
              ))}
            </div>
          </div>
        </AnimatedSection>

        {/* Recognition Banner */}
        <AnimatedSection delay={0.7}>
          <div className="mt-12 text-center">
            <p className="text-white/60 text-sm mb-3">Proudly Serving</p>
            <div className="flex flex-wrap justify-center gap-4">
              {['Lekki', 'Chevron', 'Ajah', 'Ikoyi', 'Sangotedo', 'Badore'].map(
                (area) => (
                  <span
                    key={area}
                    className="px-4 py-2 bg-white/10 rounded-full text-sm text-white"
                  >
                    {area}
                  </span>
                )
              )}
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
