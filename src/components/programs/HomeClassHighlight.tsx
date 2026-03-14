import { Link } from 'react-router-dom';
import { FiHome, FiMapPin, FiClock, FiUsers, FiShield, FiArrowRight } from 'react-icons/fi';
import { AnimatedSection } from '../ui/AnimatedSection';
import { PlaceholderImg } from '../ui/PlaceholderImg';
import { Button } from '../ui/Button';
import { Badge } from '../ui/Badge';
import { academyInfo } from '../../data/academyInfo';

const benefits = [
  {
    icon: FiHome,
    title: 'Maximum Privacy',
    description: 'Learn in the comfort and privacy of your own pool',
  },
  {
    icon: FiClock,
    title: 'Zero Travel Time',
    description: 'Coach Olumide comes directly to your home',
  },
  {
    icon: FiUsers,
    title: 'Family Sessions',
    description: 'Teach your entire family in one convenient location',
  },
  {
    icon: FiShield,
    title: 'Familiar Environment',
    description: 'Learn in a pool you already know and trust',
  },
];

export const HomeClassHighlight = () => {
  return (
    <section className="py-16 md:py-24 bg-gradient-to-br from-ocean to-ocean-dark text-white relative overflow-hidden">
      {/* Water pattern overlay */}
      <div className="absolute inset-0 opacity-5">
        <svg
          className="w-full h-full"
          viewBox="0 0 100 100"
          preserveAspectRatio="none"
        >
          <pattern
            id="water-waves"
            x="0"
            y="0"
            width="20"
            height="20"
            patternUnits="userSpaceOnUse"
          >
            <path
              d="M0,10 Q5,5 10,10 T20,10"
              fill="none"
              stroke="white"
              strokeWidth="0.5"
            />
          </pattern>
          <rect width="100%" height="100%" fill="url(#water-waves)" />
        </svg>
      </div>

      <div className="container mx-auto px-4 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
          {/* Content */}
          <AnimatedSection direction="left">
            <div>
              <Badge variant="amber" size="md" className="mb-4">
                <FiHome className="w-3 h-3 mr-1" />
                Premium Home Service
              </Badge>

              <h2 className="font-outfit font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
                Private Home Swimming Lessons
              </h2>

              <div className="w-16 h-1 bg-amber mb-6" />

              <p className="text-lg text-white/90 mb-6 leading-relaxed">
                The luxury of learning in your own pool. Coach Olumide brings the
                full Oswimsport experience directly to your home. Enjoy maximum
                privacy, zero travel time, flexible scheduling, and the comfort
                of your familiar environment.
              </p>

              <p className="text-white/80 mb-8">
                Ideal for busy professionals, families with young children,
                individuals who value privacy, or anyone who prefers the
                convenience of learning at home.
              </p>

              {/* Benefits Grid */}
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mb-8">
                {benefits.map((benefit, index) => (
                  <div
                    key={index}
                    className="flex items-start gap-3 bg-white/10 backdrop-blur rounded-lg p-4"
                  >
                    <div className="w-10 h-10 rounded-full bg-amber/20 flex items-center justify-center flex-shrink-0">
                      <benefit.icon className="w-5 h-5 text-amber" />
                    </div>
                    <div>
                      <h4 className="font-outfit font-semibold text-white text-sm">
                        {benefit.title}
                      </h4>
                      <p className="text-xs text-white/70">{benefit.description}</p>
                    </div>
                  </div>
                ))}
              </div>

              {/* Areas Served */}
              <div className="bg-white/10 backdrop-blur rounded-xl p-4 mb-8">
                <div className="flex items-center gap-2 mb-3">
                  <FiMapPin className="w-5 h-5 text-amber" />
                  <h4 className="font-outfit font-semibold text-white">
                    Areas We Serve
                  </h4>
                </div>
                <div className="flex flex-wrap gap-2">
                  {academyInfo.areasServed.map((area, index) => (
                    <span
                      key={index}
                      className="text-sm bg-white/10 text-white px-3 py-1 rounded-full"
                    >
                      {area}
                    </span>
                  ))}
                </div>
              </div>

              {/* CTA */}
              <div className="flex flex-col sm:flex-row gap-4">
                <Link to="/schedule">
                  <Button
                    variant="amber"
                    size="lg"
                    rightIcon={<FiArrowRight />}
                  >
                    Book Home Lessons
                  </Button>
                </Link>
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                >
                  <Button variant="outline" size="lg">
                    Inquire on WhatsApp
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>

          {/* Image */}
          <AnimatedSection direction="right" delay={0.2}>
            <div className="relative">
              {/* Main Image */}
              <PlaceholderImg
                src="/images/programs/program-home.jpg"
                alt="Private home swimming lesson"
                aspectRatio="aspect-[4/3]"
                className="rounded-2xl shadow-2xl"
              />

              {/* Floating card */}
              <div className="absolute -bottom-6 -left-6 bg-white rounded-xl shadow-xl p-4 max-w-[200px]">
                <div className="flex items-center gap-3 mb-2">
                  <div className="w-10 h-10 rounded-full bg-cyan/10 flex items-center justify-center">
                    <FiHome className="w-5 h-5 text-cyan" />
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-ocean text-lg">
                      Your Pool
                    </p>
                    <p className="text-xs text-slate">Your Comfort Zone</p>
                  </div>
                </div>
              </div>

              {/* Decorative elements */}
              <div className="absolute -top-4 -right-4 w-24 h-24 bg-amber/20 rounded-full blur-2xl" />
              <div className="absolute -bottom-8 right-12 w-32 h-32 bg-cyan/20 rounded-full blur-2xl" />
            </div>
          </AnimatedSection>
        </div>
      </div>
    </section>
  );
};
