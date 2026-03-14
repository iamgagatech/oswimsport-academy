import { Helmet } from 'react-helmet-async';
import { Link } from 'react-router-dom';
import { FaWhatsapp, FaPhone, FaEnvelope, FaArrowRight } from 'react-icons/fa';
import { PageHeader } from '../components/layout/PageHeader';
import { ContactCards } from '../components/contact/ContactCards';
import { ContactForm } from '../components/contact/ContactForm';
import { ContactMap } from '../components/contact/ContactMap';
import { AreasServedMap } from '../components/contact/AreasServedMap';
import { FAQAccordion } from '../components/contact/FAQAccordion';
import { WaveDivider } from '../components/ui/WaveDivider';
import { AnimatedSection } from '../components/ui/AnimatedSection';
import { Button } from '../components/ui/Button';
import { seoData } from '../data/seoData';
import { academyInfo } from '../data/academyInfo';

const ContactPage = () => {
  return (
    <>
      <Helmet>
        <title>{seoData.contact.title}</title>
        <meta name="description" content={seoData.contact.description} />
        <meta name="keywords" content={seoData.contact.keywords} />
        <meta property="og:title" content={seoData.contact.title} />
        <meta property="og:description" content={seoData.contact.description} />
        <link rel="canonical" href="https://www.oswimsportacademy.com/contact" />
      </Helmet>

      <PageHeader
        title="Contact Us"
        subtitle="Let's get you swimming"
        breadcrumbs={[
          { label: 'Home', href: '/' },
          { label: 'Contact', href: '/contact' },
        ]}
        heroImage="/images/hero/hero-pool.jpg"
      />

      {/* Contact Cards */}
      <ContactCards />

      {/* Contact Form & Map */}
      <section className="py-16 bg-wave">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid grid-cols-1 lg:grid-cols-2 gap-10 max-w-6xl mx-auto">
            <ContactForm />
            <ContactMap />
          </div>
        </div>
      </section>

      <WaveDivider color="white" />

      {/* Areas Served */}
      <AreasServedMap />

      {/* FAQs */}
      <FAQAccordion />

      {/* Still Have Questions */}
      <section className="py-12 bg-white">
        <div className="container mx-auto px-4 sm:px-6 lg:px-8">
          <AnimatedSection>
            <div className="max-w-3xl mx-auto text-center">
              <h2 className="font-outfit text-2xl font-bold text-ocean mb-6">
                Still Have Questions?
              </h2>
              <div className="flex flex-wrap justify-center gap-4">
                <a
                  href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
                  className="inline-flex items-center gap-2 bg-ocean text-white font-semibold rounded-full px-6 py-3 hover:bg-ocean-dark transition-colors"
                >
                  <FaPhone />
                  Call Us
                </a>
                <a
                  href={academyInfo.whatsappLink}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 bg-green-500 text-white font-semibold rounded-full px-6 py-3 hover:bg-green-600 transition-colors"
                >
                  <FaWhatsapp />
                  WhatsApp
                </a>
                <a
                  href={`mailto:${academyInfo.email}`}
                  className="inline-flex items-center gap-2 bg-slate-100 text-charcoal font-semibold rounded-full px-6 py-3 hover:bg-slate-200 transition-colors"
                >
                  <FaEnvelope />
                  Email
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>

      <WaveDivider color="ocean" flip />

      {/* Final CTA */}
      <section className="py-20 bg-gradient-to-br from-ocean via-ocean-dark to-charcoal text-white relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute inset-0 opacity-10">
          <div className="absolute top-0 left-1/4 w-96 h-96 bg-cyan rounded-full filter blur-3xl" />
          <div className="absolute bottom-0 right-1/4 w-96 h-96 bg-amber rounded-full filter blur-3xl" />
        </div>

        <div className="container mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <AnimatedSection>
            <div className="text-center max-w-3xl mx-auto">
              <span className="font-caveat text-cyan-light text-2xl">
                Ready to Take the Plunge?
              </span>
              <h2 className="font-outfit text-4xl md:text-5xl font-bold mt-4 mb-6">
                Ready to Dive In?
              </h2>
              <p className="text-white/80 text-lg mb-10">
                Your swimming journey starts with one session. Join hundreds of
                students who have discovered confidence in the water with Coach
                Olumide.
              </p>
              <div className="flex flex-col sm:flex-row gap-4 justify-center">
                <Link to="/schedule">
                  <Button
                    variant="amber"
                    size="lg"
                    rightIcon={<FaArrowRight />}
                  >
                    Book a Session
                  </Button>
                </Link>
                <a href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}>
                  <Button variant="outline" size="lg">
                    Call Now: {academyInfo.phone}
                  </Button>
                </a>
              </div>
            </div>
          </AnimatedSection>
        </div>
      </section>
    </>
  );
};

export default ContactPage;
