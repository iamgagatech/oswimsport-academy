import { Helmet } from 'react-helmet-async';
import { PageHeader } from '../components/layout/PageHeader';
import { QuickBookWhatsApp } from '../components/schedule/QuickBookWhatsApp';
import { ScheduleOverview } from '../components/schedule/ScheduleOverview';
import { BookingForm } from '../components/schedule/BookingForm';
import { BookingInfo } from '../components/schedule/BookingInfo';
import { WaveDivider } from '../components/ui/WaveDivider';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { academyInfo } from '../data/academyInfo';

const SchedulePage = () => {
  const seo = {
    title:
      'Book Swimming Lessons | Oswimsport Academy — Schedule Your Session in Lekki, Lagos',
    description:
      "Book swimming lessons with Lagos's top-rated Coach Olumide. Schedule private or group sessions for kids, adults & all levels. WhatsApp or call to book. Pelican Hotel, Lekki.",
    keywords:
      'book swimming lessons Lagos, swimming class schedule Lekki, Oswimsport booking, swimming lesson prices Lagos, schedule swimming class',
  };

  return (
    <>
      <Helmet>
        <title>{seo.title}</title>
        <meta name="description" content={seo.description} />
        <meta name="keywords" content={seo.keywords} />
        <meta property="og:title" content={seo.title} />
        <meta property="og:description" content={seo.description} />
        <link rel="canonical" href="https://www.oswimsportacademy.com/schedule" />
      </Helmet>

      <PageHeader
        title="Book a Session"
        subtitle="Your swimming journey starts here"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Schedule', href: '/schedule' },
        ]}
        heroImage="/images/hero/hero-adult.jpg"
      />

      {/* Quick Book WhatsApp - Most Prominent */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <QuickBookWhatsApp />
        </div>
      </section>

      {/* Schedule Overview */}
      <ScheduleOverview />

      <WaveDivider color="wave" />

      {/* Booking Form & Info */}
      <section className="py-16 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-5 gap-8 max-w-6xl mx-auto">
            {/* Form - 3 columns */}
            <div className="lg:col-span-3">
              <BookingForm />
            </div>

            {/* Info - 2 columns */}
            <div className="lg:col-span-2">
              <BookingInfo />
            </div>
          </div>
        </div>
      </section>

      {/* Bottom CTA */}
      <section className="py-16 bg-gradient-to-r from-ocean to-ocean-dark text-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <AnimatedSection>
            <h2 className="font-outfit text-3xl md:text-4xl font-bold mb-4">
              Questions Before Booking?
            </h2>
            <p className="text-white/80 text-lg mb-8 max-w-2xl mx-auto">
              Coach Olumide is happy to discuss your goals, answer questions,
              and recommend the perfect program for you.
            </p>
            <div className="flex flex-col sm:flex-row gap-4 justify-center">
              <a
                href={academyInfo.whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex items-center justify-center gap-2 bg-green-500 text-white font-outfit font-semibold rounded-full px-8 py-4 hover:bg-green-600 transition-colors"
              >
                Chat on WhatsApp
              </a>
              <a
                href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
                className="inline-flex items-center justify-center gap-2 bg-white text-ocean font-outfit font-semibold rounded-full px-8 py-4 hover:bg-cloud transition-colors"
              >
                Call {academyInfo.phone}
              </a>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default SchedulePage;
