import { Link } from 'react-router-dom';
import { FiCheck, FiStar, FiMessageCircle } from 'react-icons/fi';
import { SectionHeading } from '../ui/SectionHeading';
import { AnimatedSection } from '../ui/AnimatedSection';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { academyInfo } from '../../data/academyInfo';

interface Package {
  name: string;
  sessions: number;
  bestFor: string;
  includes: string[];
  popular?: boolean;
}

const packages: Package[] = [
  {
    name: 'Starter Package',
    sessions: 8,
    bestFor: 'Complete beginners',
    includes: [
      'Water confidence building',
      'Basic floating & breathing',
      'Introduction to freestyle',
      'Pool safety fundamentals',
    ],
  },
  {
    name: 'Standard Package',
    sessions: 16,
    bestFor: 'Comprehensive skill building',
    includes: [
      'Everything in Starter',
      'Full stroke training',
      'Backstroke mastery',
      'Treading water proficiency',
      'Deep water comfort',
    ],
    popular: true,
  },
  {
    name: 'Premium Package',
    sessions: 24,
    bestFor: 'Certification-level mastery',
    includes: [
      'Everything in Standard',
      'All four strokes',
      'Advanced techniques',
      'Diving & turns',
      'Fitness swimming intro',
      'Certificate of completion',
    ],
  },
];

export const PackageComparison = () => {
  return (
    <section className="py-16 md:py-24 bg-white">
      <div className="container mx-auto px-4">
        <AnimatedSection>
          <SectionHeading
            label="Choose Your Path"
            title="Session Packages"
            subtitle="Flexible packages designed to match your learning goals and pace"
          />
        </AnimatedSection>

        {/* Package Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 lg:gap-8 mt-12">
          {packages.map((pkg, index) => (
            <AnimatedSection
              key={pkg.name}
              delay={index * 0.1}
              direction="up"
            >
              <div
                className={`relative h-full bg-white rounded-2xl border-2 p-6 lg:p-8 transition-all duration-300 hover:shadow-xl ${
                  pkg.popular
                    ? 'border-amber shadow-lg scale-[1.02]'
                    : 'border-cloud-dark hover:border-cyan'
                }`}
              >
                {/* Popular Badge */}
                {pkg.popular && (
                  <div className="absolute -top-3 left-1/2 -translate-x-1/2">
                    <Badge variant="amber" size="md">
                      <FiStar className="w-3 h-3 mr-1" />
                      Most Popular
                    </Badge>
                  </div>
                )}

                {/* Header */}
                <div className="text-center mb-6 pt-2">
                  <h3 className="font-outfit font-bold text-xl text-ocean mb-2">
                    {pkg.name}
                  </h3>
                  <div className="flex items-baseline justify-center gap-1">
                    <span className="font-outfit font-bold text-4xl text-cyan">
                      {pkg.sessions}
                    </span>
                    <span className="text-slate text-sm">sessions</span>
                  </div>
                </div>

                {/* Best For */}
                <div className="bg-wave rounded-lg px-4 py-2 text-center mb-6">
                  <span className="text-sm text-ocean font-medium">
                    Best for: {pkg.bestFor}
                  </span>
                </div>

                {/* Includes */}
                <div className="space-y-3 mb-8">
                  <h4 className="font-outfit font-semibold text-charcoal text-sm uppercase tracking-wide">
                    What's Included:
                  </h4>
                  <ul className="space-y-2">
                    {pkg.includes.map((item, i) => (
                      <li
                        key={i}
                        className="flex items-start gap-2 text-sm text-charcoal-light"
                      >
                        <FiCheck className="w-4 h-4 text-success flex-shrink-0 mt-0.5" />
                        <span>{item}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* CTA */}
                <Link to="/schedule" className="block">
                  <Button
                    variant={pkg.popular ? 'amber' : 'primary'}
                    className="w-full"
                  >
                    Choose {pkg.name.split(' ')[0]}
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          ))}
        </div>

        {/* Note */}
        <AnimatedSection delay={0.4}>
          <div className="mt-12 text-center bg-cloud rounded-2xl p-6 md:p-8">
            <p className="text-charcoal-light mb-4">
              All packages include personalized coaching with Coach Olumide.
              <br className="hidden md:block" />
              Contact us for current pricing and package customization.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a href={academyInfo.whatsappLink} target="_blank" rel="noopener noreferrer">
                <Button variant="amber" leftIcon={<FiMessageCircle />}>
                  Get a Quote on WhatsApp
                </Button>
              </a>
              <Link to="/contact">
                <Button variant="ghost">Contact Us</Button>
              </Link>
            </div>
          </div>
        </AnimatedSection>
      </div>
    </section>
  );
};
