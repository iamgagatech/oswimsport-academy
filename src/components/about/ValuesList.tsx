import { FiHeart, FiShield, FiStar, FiUsers } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';

const values = [
  {
    icon: FiHeart,
    title: 'Patience Above All',
    description:
      "We never rush. Every learner moves at their own pace. Whether it takes 4 sessions or 24, we're committed to your success without pressure.",
    color: 'bg-rose-50 text-rose-500',
  },
  {
    icon: FiShield,
    title: 'Safety First',
    description:
      "Water safety isn't just taught — it's embedded in every session. We ensure you not only learn to swim but understand how to stay safe in and around water.",
    color: 'bg-blue-50 text-blue-500',
  },
  {
    icon: FiStar,
    title: 'Excellence Always',
    description:
      "We don't settle for mediocre results. Our goal is confident, independent swimmers who can enjoy water for the rest of their lives.",
    color: 'bg-amber-50 text-amber-500',
  },
  {
    icon: FiUsers,
    title: 'Inclusion',
    description:
      'Swimming is for everyone. We welcome all ages, abilities, and backgrounds — including special needs learners who deserve patient, adapted instruction.',
    color: 'bg-emerald-50 text-emerald-500',
  },
];

export const ValuesList = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionHeading
            label="Our Values"
            title="What We Believe"
            subtitle="The principles that guide everything we do at Oswimsport Academy"
          />
        </AnimatedSection>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 lg:gap-8 mt-12">
          {values.map((value, index) => (
            <AnimatedSection
              key={value.title}
              delay={index * 0.1}
              direction="up"
            >
              <div className="bg-cloud rounded-2xl p-6 md:p-8 h-full hover:shadow-lg transition-shadow duration-300">
                <div
                  className={`w-14 h-14 rounded-xl ${value.color} flex items-center justify-center mb-4`}
                >
                  <value.icon className="w-7 h-7" />
                </div>
                <h3 className="font-outfit font-bold text-xl text-ocean mb-3">
                  {value.title}
                </h3>
                <p className="text-charcoal-light leading-relaxed">
                  {value.description}
                </p>
              </div>
            </AnimatedSection>
          ))}
        </div>
      </div>
    </section>
  );
};
