import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FiArrowRight, FiPhone, FiMapPin, FiStar, FiUsers, FiClock, FiAward, FiCheck, FiMessageCircle } from 'react-icons/fi';
import { seoData } from '../data/seoData';
import { academyInfo } from '../data/academyInfo';
import { coachData } from '../data/coachData';
import { getPopularPrograms } from '../data/programsData';
import { reviewsData } from '../data/reviewsData';
import { SectionHeading } from '../components/ui/SectionHeading';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { Badge } from '../components/ui/Badge';
import { WaveDivider } from '../components/ui/WaveDivider';
import { PlaceholderImg } from '../components/ui/PlaceholderImg';
import { StarRating } from '../components/ui/StarRating';

export const HomePage = () => {
  const popularPrograms = getPopularPrograms();

  return (
    <>
      <Helmet>
        <title>{seoData.home.title}</title>
        <meta name="description" content={seoData.home.description} />
        <meta name="keywords" content={seoData.home.keywords} />
      </Helmet>

      {/* Hero Section */}
      <section className="relative min-h-screen flex items-center justify-center overflow-hidden">
        {/* Background */}
        <div
          className="absolute inset-0 bg-cover bg-center bg-no-repeat animate-kenBurns"
          style={{ backgroundImage: 'url(/images/hero/hero-main.jpg)' }}
        />
        <div className="absolute inset-0 bg-gradient-to-t from-ocean-dark/90 via-ocean/50 to-ocean-dark/30" />

        {/* Content */}
        <div className="relative z-10 container mx-auto px-4 text-center py-32">
          <AnimatedSection>
            <span className="font-caveat text-xl md:text-2xl text-cyan-light mb-4 block">
              Professional Swimming Academy
            </span>
          </AnimatedSection>

          <AnimatedSection delay={0.1}>
            <h1 className="font-outfit font-bold text-4xl md:text-5xl lg:text-6xl xl:text-7xl text-white mb-6 leading-tight">
              Learn to Swim with Lagos's
              <br />
              <span className="text-gradient-cyan">#1 Rated Coach</span>
            </h1>
          </AnimatedSection>

          <AnimatedSection delay={0.2}>
            <div className="w-24 h-1 bg-amber mx-auto mb-6" />
          </AnimatedSection>

          <AnimatedSection delay={0.3}>
            <p className="text-lg md:text-xl text-white/80 max-w-2xl mx-auto mb-6">
              From zero to swimming in as few as 8 sessions — kids, adults & all levels welcome
            </p>
          </AnimatedSection>

          <AnimatedSection delay={0.4}>
            <div className="inline-flex items-center gap-2 bg-white/10 backdrop-blur-sm rounded-full px-4 py-2 mb-8">
              <FiStar className="w-5 h-5 text-amber fill-amber" />
              <span className="text-white font-outfit">
                {academyInfo.rating.value}/5 — {academyInfo.rating.count} Google Reviews
              </span>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.5}>
            <div className="flex flex-col sm:flex-row gap-4 justify-center mb-8">
              <Link to="/programs">
                <Button variant="outline" size="lg">
                  View Programs
                </Button>
              </Link>
              <Link to="/schedule">
                <Button variant="amber" size="lg" className="animate-pulseGlow">
                  Book a Session
                </Button>
              </Link>
            </div>
          </AnimatedSection>

          <AnimatedSection delay={0.6}>
            <div className="flex flex-wrap justify-center gap-4 text-sm text-white/60">
              <span className="flex items-center gap-1">
                <FiPhone className="w-4 h-4" />
                {academyInfo.phone}
              </span>
              <span className="flex items-center gap-1">
                <FiMapPin className="w-4 h-4" />
                Lekki, Lagos
              </span>
            </div>
          </AnimatedSection>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-8 left-1/2 -translate-x-1/2 animate-bounceGentle">
          <div className="w-6 h-10 border-2 border-white/30 rounded-full flex justify-center pt-2">
            <div className="w-1 h-2 bg-white/60 rounded-full animate-bounce" />
          </div>
        </div>
      </section>

      {/* Trust Bar */}
      <section className="bg-gradient-to-r from-cyan to-ocean text-white py-4 md:py-6">
        <div className="container mx-auto px-4">
          <div className="flex flex-wrap justify-center items-center gap-6 md:gap-12 text-center">
            <div className="flex items-center gap-2">
              <FiStar className="w-5 h-5 text-amber" />
              <span className="font-outfit font-semibold">4.9 Rating</span>
            </div>
            <div className="flex items-center gap-2">
              <FiUsers className="w-5 h-5" />
              <span className="font-outfit font-semibold">64+ Reviews</span>
            </div>
            <div className="flex items-center gap-2">
              <FiClock className="w-5 h-5" />
              <span className="font-outfit font-semibold">15+ Years Experience</span>
            </div>
            <div className="flex items-center gap-2">
              <FiAward className="w-5 h-5" />
              <span className="font-outfit font-semibold">500+ Students</span>
            </div>
          </div>
        </div>
      </section>

      {/* Welcome Section */}
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Image */}
            <AnimatedSection direction="left">
              <div className="relative">
                <PlaceholderImg
                  src="/images/facilities/pool-overview.jpg"
                  alt="Oswimsport Academy pool"
                  aspectRatio="aspect-[4/3]"
                  className="rounded-2xl shadow-xl"
                />
                <div className="absolute -bottom-6 -right-6 md:-bottom-8 md:-right-8">
                  <PlaceholderImg
                    src="/images/coach/coach-olumide-teaching.jpg"
                    alt="Coach Olumide teaching"
                    aspectRatio="aspect-square"
                    className="w-32 h-32 md:w-40 md:h-40 rounded-2xl border-4 border-white shadow-xl"
                  />
                </div>
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection direction="right" delay={0.2}>
              <div>
                <SectionHeading
                  label="Welcome"
                  title="Where Swimming Dreams Come True"
                  align="left"
                />
                <p className="text-charcoal-light leading-relaxed mb-4">
                  Oswimsport Academy is Lagos's premier swimming school, trusted by hundreds of students — from toddlers taking their first splash to adults conquering lifelong water fears. Based at the outdoor pool of Pelican International Hotel in the heart of Lekki, we provide a safe, clean, and supportive environment for learning.
                </p>
                <p className="text-charcoal-light leading-relaxed mb-6">
                  Led by Coach Olumide Friday Idowu, a certified instructor with over 15 years of experience, our academy delivers personalized coaching that produces results from your very first session.
                </p>

                <div className="grid grid-cols-2 gap-4 mb-6">
                  {[
                    { icon: '🏊', text: 'All Ages & Levels' },
                    { icon: '🏠', text: 'Home Lessons Available' },
                    { icon: '👨‍👩‍👧‍👦', text: 'Family Programs' },
                    { icon: '♿', text: 'Special Needs Inclusive' },
                  ].map((item, index) => (
                    <div
                      key={index}
                      className="flex items-center gap-2 bg-wave rounded-lg px-3 py-2"
                    >
                      <span className="text-xl">{item.icon}</span>
                      <span className="text-sm font-outfit font-medium text-ocean">
                        {item.text}
                      </span>
                    </div>
                  ))}
                </div>

                <Link to="/about">
                  <Button variant="primary" rightIcon={<FiArrowRight />}>
                    Learn About Us
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Program Highlights */}
      <WaveDivider color="fill-wave" />
      <section className="py-16 md:py-24 bg-wave">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionHeading
              label="Our Programs"
              title="Swimming Programs for Everyone"
              subtitle="Choose the program that fits your goals"
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 xl:grid-cols-4 gap-6 mt-12">
            {popularPrograms.slice(0, 4).map((program, index) => (
              <AnimatedSection key={program.id} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl shadow-md hover:shadow-xl hover:-translate-y-2 transition-all duration-300 overflow-hidden border-b-4 border-transparent hover:border-cyan h-full flex flex-col">
                  <div className="relative">
                    <PlaceholderImg
                      src={program.image}
                      alt={program.name}
                      aspectRatio="aspect-[4/3]"
                      className="transition-transform duration-500 group-hover:scale-105"
                    />
                    <div className="absolute top-3 right-3">
                      <Badge variant={program.popular ? 'amber' : 'primary'} size="sm">
                        {program.badges[0]}
                      </Badge>
                    </div>
                  </div>
                  <div className="p-5 flex-1 flex flex-col">
                    <h3 className="font-outfit font-bold text-lg text-ocean mb-2">
                      {program.name}
                    </h3>
                    <p className="text-sm text-charcoal-light mb-4 line-clamp-2 flex-1">
                      {program.shortDescription}
                    </p>
                    <Link
                      to="/programs"
                      className="text-cyan hover:text-cyan-dark font-outfit font-semibold text-sm inline-flex items-center gap-1"
                    >
                      Learn More <FiArrowRight className="w-4 h-4" />
                    </Link>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>

          <AnimatedSection delay={0.5}>
            <div className="text-center mt-10">
              <Link to="/programs">
                <Button variant="primary" size="lg" rightIcon={<FiArrowRight />}>
                  View All Programs
                </Button>
              </Link>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Coach Preview */}
      <WaveDivider color="fill-white" flip />
      <section className="py-16 md:py-24 bg-white">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
            {/* Portrait */}
            <AnimatedSection direction="left">
              <div className="relative">
                <PlaceholderImg
                  src={coachData.image}
                  alt={coachData.name}
                  aspectRatio="aspect-[3/4]"
                  className="rounded-2xl shadow-2xl max-w-md mx-auto"
                />
                <div className="absolute -bottom-4 -right-4 bg-white rounded-xl shadow-lg p-4 flex items-center gap-3">
                  <div className="flex">
                    {[...Array(5)].map((_, i) => (
                      <FiStar key={i} className="w-5 h-5 text-amber fill-amber" />
                    ))}
                  </div>
                  <div>
                    <p className="font-outfit font-bold text-ocean">4.9/5</p>
                    <p className="text-xs text-slate">64 Reviews</p>
                  </div>
                </div>
              </div>
            </AnimatedSection>

            {/* Content */}
            <AnimatedSection direction="right" delay={0.2}>
              <div>
                <span className="font-caveat text-xl text-amber mb-2 block">
                  Meet Your Coach
                </span>
                <h2 className="font-outfit font-bold text-3xl md:text-4xl text-ocean mb-2">
                  {coachData.name}
                </h2>
                <p className="text-lg text-slate mb-4">{coachData.title}</p>
                <p className="text-charcoal-light leading-relaxed mb-4">
                  {coachData.bio[0]}
                </p>

                <div className="grid grid-cols-2 gap-3 mb-6">
                  {coachData.credentials.slice(0, 4).map((credential, index) => (
                    <div key={index} className="flex items-center gap-2 text-sm">
                      <FiCheck className="w-4 h-4 text-success flex-shrink-0" />
                      <span className="text-charcoal">{credential}</span>
                    </div>
                  ))}
                </div>

                <blockquote className="border-l-4 border-amber pl-4 py-2 bg-amber/5 rounded-r-lg mb-6">
                  <p className="text-charcoal italic">"{coachData.quote}"</p>
                  <cite className="text-ocean font-outfit font-semibold text-sm not-italic mt-2 block">
                    — Coach Olumide
                  </cite>
                </blockquote>

                <Link to="/schedule">
                  <Button variant="amber" size="lg" rightIcon={<FiArrowRight />}>
                    Book a Session with Coach Olumide
                  </Button>
                </Link>
              </div>
            </AnimatedSection>
          </div>
        </div>
      </section>

      {/* Testimonials */}
      <WaveDivider color="fill-cloud" />
      <section className="py-16 md:py-24 bg-cloud">
        <div className="container mx-auto px-4">
          <AnimatedSection>
            <SectionHeading
              label="What Swimmers Say"
              title="Life-Changing Reviews from Real Students"
              subtitle={`${academyInfo.rating.value} out of 5 — ${academyInfo.rating.count} Google Reviews`}
            />
          </AnimatedSection>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 mt-12">
            {reviewsData.slice(0, 6).map((review, index) => (
              <AnimatedSection key={review.id} delay={index * 0.1} direction="up">
                <div className="bg-white rounded-2xl p-6 shadow-md hover:shadow-lg transition-shadow h-full flex flex-col">
                  <div className="text-amber text-3xl mb-3">"</div>
                  <p className="text-charcoal-light text-sm italic flex-1 mb-4">
                    {review.text}
                  </p>
                  <div className="flex items-center justify-between">
                    <div>
                      <StarRating rating={review.rating} />
                      <p className="font-outfit font-semibold text-ocean text-sm mt-1">
                        {review.name}
                      </p>
                      {review.isLocalGuide && (
                        <span className="text-xs text-slate">Local Guide</span>
                      )}
                    </div>
                    <span className="text-xs text-slate bg-cloud px-2 py-1 rounded">
                      Google Review
                    </span>
                  </div>
                </div>
              </AnimatedSection>
            ))}
          </div>
        </div>
      </section>

      {/* CTA Banner */}
      <section className="relative py-20 md:py-28 overflow-hidden">
        <div
          className="absolute inset-0 bg-cover bg-center"
          style={{ backgroundImage: 'url(/images/hero/hero-pool.jpg)' }}
        />
        <div className="absolute inset-0 bg-ocean-dark/80" />

        <div className="relative z-10 container mx-auto px-4 text-center">
          <AnimatedSection>
            <h2 className="font-outfit font-bold text-3xl md:text-4xl lg:text-5xl text-white mb-4">
              Ready to Dive In?
            </h2>
            <p className="text-lg text-white/80 max-w-2xl mx-auto mb-8">
              Your swimming journey starts with one session. Book today and experience why {academyInfo.rating.count} students gave us {academyInfo.rating.value} stars.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <Link to="/schedule">
                <Button variant="amber" size="lg">
                  Book Your First Session
                </Button>
              </Link>
              <a href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}>
                <Button variant="outline" size="lg" leftIcon={<FiPhone />}>
                  Call Now: {academyInfo.phone}
                </Button>
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>

      {/* Location Strip */}
      <section className="py-8 md:py-12 bg-cloud-dark">
        <div className="container mx-auto px-4">
          <div className="grid grid-cols-1 md:grid-cols-3 gap-6 text-center">
            <div className="flex flex-col items-center">
              <FiClock className="w-6 h-6 text-cyan mb-2" />
              <p className="font-outfit font-semibold text-ocean">Hours</p>
              <p className="text-sm text-charcoal-light">Mon-Sat: 8AM - 7PM</p>
              <p className="text-sm text-charcoal-light">Sun: 1PM - 6PM</p>
            </div>
            <div className="flex flex-col items-center">
              <FiMapPin className="w-6 h-6 text-cyan mb-2" />
              <p className="font-outfit font-semibold text-ocean">Location</p>
              <p className="text-sm text-charcoal-light">{academyInfo.locatedIn}</p>
              <p className="text-sm text-charcoal-light">{academyInfo.address.street}</p>
            </div>
            <div className="flex flex-col items-center">
              <FiPhone className="w-6 h-6 text-cyan mb-2" />
              <p className="font-outfit font-semibold text-ocean">Contact</p>
              <a href={`tel:${academyInfo.phone.replace(/\s/g, '')}`} className="text-sm text-charcoal-light hover:text-cyan">
                {academyInfo.phone}
              </a>
              <a
                href={academyInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="text-sm text-green-600 hover:text-green-700 flex items-center gap-1"
              >
                <FiMessageCircle className="w-4 h-4" /> WhatsApp
              </a>
            </div>
          </div>
        </div>
      </section>
    </>
  );
};

export default HomePage;
