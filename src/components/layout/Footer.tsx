import { Link } from 'react-router-dom';
import { FiPhone, FiMail, FiMapPin, FiClock, FiInstagram, FiFacebook, FiArrowRight } from 'react-icons/fi';
import { FaTripadvisor } from 'react-icons/fa';
import { Button } from '../ui/Button';
import { academyInfo } from '../../data/academyInfo';
import { navigationData } from '../../data/navigationData';

export const Footer = () => {
  const currentYear = new Date().getFullYear();

  return (
    <footer className="relative">
      {/* Wave Top */}
      <svg
        viewBox="0 0 1440 100"
        preserveAspectRatio="none"
        className="w-full h-12 md:h-16 fill-ocean-dark -mb-1"
      >
        <path d="M0,64 C288,100 576,20 864,64 C1152,108 1440,40 1440,40 L1440,100 L0,100 Z" />
      </svg>

      <div className="bg-ocean-dark text-white">
        <div className="container mx-auto px-4 py-12 md:py-16">
          {/* Main Footer Content */}
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-12">
            {/* Column 1: Logo & Description */}
            <div className="lg:col-span-1">
              <Link to="/" className="flex items-center gap-2 mb-4">
                <div className="w-10 h-10 rounded-full bg-gradient-to-br from-cyan to-ocean-light flex items-center justify-center">
                  <span className="text-white font-outfit font-bold text-lg">O</span>
                </div>
                <div>
                  <span className="font-outfit font-bold text-lg text-white">Oswimsport</span>
                  <span className="font-outfit font-medium text-lg text-cyan-light ml-1">Academy</span>
                </div>
              </Link>
              <p className="text-white/70 text-sm mb-4 leading-relaxed">
                {academyInfo.tagline} — {academyInfo.secondaryTagline}. Lagos's top-rated swimming school with 15+ years of excellence.
              </p>
              <div className="flex items-center gap-2 bg-white/10 rounded-lg px-3 py-2 inline-flex">
                <span className="text-amber">⭐ {academyInfo.rating.value}</span>
                <span className="text-white/60">•</span>
                <span className="text-white/70 text-sm">{academyInfo.rating.count} Reviews</span>
              </div>
            </div>

            {/* Column 2: Quick Links */}
            <div>
              <h4 className="font-outfit font-semibold text-lg mb-4">Quick Links</h4>
              <nav className="space-y-2">
                {navigationData.map((item) => (
                  <Link
                    key={item.href}
                    to={item.href}
                    className="block text-white/70 hover:text-cyan-light transition-colors text-sm py-1"
                  >
                    {item.label}
                  </Link>
                ))}
              </nav>
            </div>

            {/* Column 3: Contact */}
            <div>
              <h4 className="font-outfit font-semibold text-lg mb-4">Contact Us</h4>
              <div className="space-y-3">
                <a
                  href={`tel:${academyInfo.phone.replace(/\s/g, '')}`}
                  className="flex items-start gap-3 text-white/70 hover:text-cyan-light transition-colors text-sm"
                >
                  <FiPhone className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{academyInfo.phone}</span>
                </a>
                <a
                  href={`mailto:${academyInfo.email}`}
                  className="flex items-start gap-3 text-white/70 hover:text-cyan-light transition-colors text-sm"
                >
                  <FiMail className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>{academyInfo.email}</span>
                </a>
                <div className="flex items-start gap-3 text-white/70 text-sm">
                  <FiMapPin className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    {academyInfo.locatedIn}
                    <br />
                    {academyInfo.address.street}
                    <br />
                    {academyInfo.address.city}, {academyInfo.address.state}
                  </span>
                </div>
                <div className="flex items-start gap-3 text-white/70 text-sm">
                  <FiClock className="w-4 h-4 mt-0.5 flex-shrink-0" />
                  <span>
                    Mon-Sat: 8AM - 7PM
                    <br />
                    Sun: 1PM - 6PM
                  </span>
                </div>
              </div>
            </div>

            {/* Column 4: Social & CTA */}
            <div>
              <h4 className="font-outfit font-semibold text-lg mb-4">Follow Us</h4>
              <div className="flex gap-3 mb-6">
                <a
                  href={academyInfo.social.instagram}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-cyan hover:text-white transition-all"
                  aria-label="Instagram"
                >
                  <FiInstagram className="w-5 h-5" />
                </a>
                <a
                  href={academyInfo.social.facebook}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-cyan hover:text-white transition-all"
                  aria-label="Facebook"
                >
                  <FiFacebook className="w-5 h-5" />
                </a>
                <a
                  href={academyInfo.social.tripadvisor}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="w-10 h-10 rounded-full bg-white/10 flex items-center justify-center text-white hover:bg-cyan hover:text-white transition-all"
                  aria-label="TripAdvisor"
                >
                  <FaTripadvisor className="w-5 h-5" />
                </a>
              </div>

              <div className="bg-white/5 rounded-xl p-4">
                <p className="text-sm text-white/80 mb-3">Ready to swim?</p>
                <Link to="/schedule">
                  <Button
                    variant="amber"
                    size="sm"
                    rightIcon={<FiArrowRight />}
                    className="w-full"
                  >
                    Book Now
                  </Button>
                </Link>
              </div>
            </div>
          </div>

          {/* Bottom Bar */}
          <div className="mt-12 pt-8 border-t border-white/10 flex flex-col md:flex-row justify-between items-center gap-4 text-sm text-white/50">
            <p>© {currentYear} Oswimsport Academy. All rights reserved.</p>
            <p>Professional Swimming Lessons in Lagos, Nigeria</p>
          </div>
        </div>
      </div>
    </footer>
  );
};
