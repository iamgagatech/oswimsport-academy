import { FiTarget, FiClipboard, FiActivity, FiAward } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';

const steps = [
  {
    number: 1,
    icon: FiTarget,
    title: 'Assessment',
    description:
      "We begin by understanding your comfort level, fears, goals, and swimming experience. No judgment, just understanding. This forms the foundation of your personalized learning journey.",
  },
  {
    number: 2,
    icon: FiClipboard,
    title: 'Personalized Plan',
    description:
      "Based on your assessment, Coach Olumide designs a lesson plan tailored specifically to your pace and objectives. Whether you need more time on water confidence or want to fast-track to strokes, your plan adapts to you.",
  },
  {
    number: 3,
    icon: FiActivity,
    title: 'Progressive Training',
    description:
      "Through patient, structured sessions, you build skills incrementally — from water comfort to full stroke mastery. Each session builds on the previous one, ensuring solid foundations before advancing.",
  },
  {
    number: 4,
    icon: FiAward,
    title: 'Confidence & Independence',
    description:
      "The goal isn't just technique — it's genuine water confidence. You'll leave able to swim safely and enjoyably on your own, with skills you'll carry for life.",
  },
];

export const TeachingPhilosophy = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionHeading
            label="Our Approach"
            title="How We Teach"
            subtitle="A proven methodology that transforms non-swimmers into confident swimmers"
          />
        </AnimatedSection>

        {/* Desktop: Horizontal Timeline */}
        <div className="hidden lg:block mt-16">
          <div className="relative">
            {/* Connecting Line */}
            <div className="absolute top-12 left-0 right-0 h-1 bg-gradient-to-r from-cyan via-ocean to-amber" />

            <div className="grid grid-cols-4 gap-8">
              {steps.map((step, index) => (
                <AnimatedSection
                  key={step.number}
                  delay={index * 0.15}
                  direction="up"
                >
                  <div className="relative">
                    {/* Number Circle */}
                    <div className="w-24 h-24 mx-auto mb-6 rounded-full bg-gradient-to-br from-cyan to-ocean flex items-center justify-center shadow-lg relative z-10">
                      <span className="font-outfit font-bold text-3xl text-white">
                        {step.number}
                      </span>
                    </div>

                    {/* Icon */}
                    <div className="w-12 h-12 mx-auto mb-4 rounded-full bg-wave flex items-center justify-center">
                      <step.icon className="w-6 h-6 text-cyan" />
                    </div>

                    {/* Content */}
                    <div className="text-center">
                      <h3 className="font-outfit font-bold text-xl text-ocean mb-3">
                        {step.title}
                      </h3>
                      <p className="text-sm text-charcoal-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Mobile/Tablet: Vertical Timeline */}
        <div className="lg:hidden mt-12">
          <div className="relative">
            {/* Vertical Line */}
            <div className="absolute left-6 top-0 bottom-0 w-1 bg-gradient-to-b from-cyan via-ocean to-amber" />

            <div className="space-y-8">
              {steps.map((step, index) => (
                <AnimatedSection
                  key={step.number}
                  delay={index * 0.1}
                  direction="left"
                >
                  <div className="relative flex gap-6">
                    {/* Number Circle */}
                    <div className="w-12 h-12 rounded-full bg-gradient-to-br from-cyan to-ocean flex items-center justify-center shadow-lg relative z-10 flex-shrink-0">
                      <span className="font-outfit font-bold text-lg text-white">
                        {step.number}
                      </span>
                    </div>

                    {/* Content */}
                    <div className="bg-cloud rounded-xl p-5 flex-1">
                      <div className="flex items-center gap-3 mb-3">
                        <div className="w-10 h-10 rounded-full bg-wave flex items-center justify-center">
                          <step.icon className="w-5 h-5 text-cyan" />
                        </div>
                        <h3 className="font-outfit font-bold text-lg text-ocean">
                          {step.title}
                        </h3>
                      </div>
                      <p className="text-sm text-charcoal-light leading-relaxed">
                        {step.description}
                      </p>
                    </div>
                  </div>
                </AnimatedSection>
              ))}
            </div>
          </div>
        </div>

        {/* Philosophy Note */}
        <AnimatedSection delay={0.6}>
          <div className="mt-16 bg-gradient-to-r from-ocean to-ocean-dark rounded-2xl p-8 text-center text-white">
            <p className="font-caveat text-xl mb-2 text-cyan-light">
              Our Philosophy
            </p>
            <p className="font-outfit text-xl md:text-2xl max-w-3xl mx-auto">
              "Every person learns differently. My job is to understand your unique
              fears, build your confidence step by step, and create a safe
              environment where you can discover the joy of swimming."
            </p>
            <p className="mt-4 text-white/70">— Coach Olumide</p>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
