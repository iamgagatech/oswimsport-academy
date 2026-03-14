import { FaMapMarkerAlt, FaCarAlt, FaShieldAlt, FaParking, FaExternalLinkAlt } from 'react-icons/fa';
import { AnimatedSection } from '../ui/AnimatedSection';
import { academyInfo } from '../../data/academyInfo';

export const ContactMap = () => {
  const mapSrc = `https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3964.7194729685073!2d3.5316!3d6.4316!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x0%3A0x0!2sPelican%20International%20Hotel!5e0!3m2!1sen!2sng!4v1699000000000!5m2!1sen!2sng`;

  const directions = [
    {
      icon: FaMapMarkerAlt,
      text: 'Our training pool is inside Pelican International Hotel, Chevy View Estate, off Chevron Drive (after Chevron Roundabout on Lekki-Epe Expressway).',
    },
    {
      icon: FaShieldAlt,
      text: "Tell the estate gate security you're visiting Pelican Hotel for swimming lessons.",
    },
    {
      icon: FaParking,
      text: 'Free parking available inside the hotel compound.',
    },
  ];

  return (
    <AnimatedSection delay={0.2} direction="right">
      <div className="space-y-6">
        {/* Map */}
        <div className="rounded-2xl overflow-hidden shadow-lg h-[300px] md:h-[350px]">
          <iframe
            src={mapSrc}
            width="100%"
            height="100%"
            style={{ border: 0 }}
            allowFullScreen
            loading="lazy"
            referrerPolicy="no-referrer-when-downgrade"
            title="Oswimsport Academy Location - Pelican International Hotel"
          />
        </div>

        {/* Getting Here */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="font-outfit font-semibold text-lg text-ocean flex items-center gap-2 mb-4">
            <FaCarAlt className="text-cyan" />
            Getting Here
          </h3>

          <div className="space-y-4">
            {directions.map((item, index) => (
              <div key={index} className="flex items-start gap-3">
                <div className="w-8 h-8 bg-cyan/10 rounded-full flex items-center justify-center flex-shrink-0">
                  <item.icon className="text-cyan text-sm" />
                </div>
                <p className="text-slate text-sm leading-relaxed pt-1">{item.text}</p>
              </div>
            ))}
          </div>

          <a
            href={`https://www.google.com/maps/search/?api=1&query=${encodeURIComponent(
              academyInfo.address.full
            )}`}
            target="_blank"
            rel="noopener noreferrer"
            className="mt-6 inline-flex items-center gap-2 bg-cyan text-white font-semibold rounded-full px-6 py-3 hover:bg-cyan-dark transition-colors"
          >
            Get Directions <FaExternalLinkAlt className="text-sm" />
          </a>
        </div>
      </div>
    </AnimatedSection>
  );
};
