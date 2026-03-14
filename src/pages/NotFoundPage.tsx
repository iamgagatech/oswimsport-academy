import { Link } from 'react-router-dom';
import { Helmet } from 'react-helmet-async';
import { FiHome, FiArrowRight } from 'react-icons/fi';
import { Button } from '../components/ui/Button';
import { seoData } from '../data/seoData';

export const NotFoundPage = () => {
  return (
    <>
      <Helmet>
        <title>{seoData.notFound.title}</title>
        <meta name="description" content={seoData.notFound.description} />
      </Helmet>

      <div className="min-h-screen flex items-center justify-center bg-gradient-to-br from-ocean-dark via-ocean to-cyan-dark relative overflow-hidden">
        {/* Water pattern background */}
        <div className="absolute inset-0 opacity-10">
          <svg
            className="w-full h-full"
            viewBox="0 0 100 100"
            preserveAspectRatio="none"
          >
            <pattern
              id="water-404"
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
                strokeWidth="0.3"
              />
            </pattern>
            <rect width="100%" height="100%" fill="url(#water-404)" />
          </svg>
        </div>

        {/* Floating bubbles */}
        <div className="absolute inset-0 overflow-hidden pointer-events-none">
          {[...Array(10)].map((_, i) => (
            <div
              key={i}
              className="absolute w-4 h-4 md:w-6 md:h-6 rounded-full bg-white/10 animate-float"
              style={{
                left: `${Math.random() * 100}%`,
                top: `${Math.random() * 100}%`,
                animationDelay: `${Math.random() * 3}s`,
                animationDuration: `${3 + Math.random() * 2}s`,
              }}
            />
          ))}
        </div>

        <div className="relative z-10 text-center px-4">
          {/* Swimmer Icon */}
          <div className="mb-6">
            <svg
              className="w-24 h-24 md:w-32 md:h-32 mx-auto text-cyan-light opacity-80"
              fill="currentColor"
              viewBox="0 0 24 24"
            >
              <path d="M12 5C10.89 5 10 4.11 10 3C10 1.89 10.89 1 12 1C13.11 1 14 1.89 14 3C14 4.11 13.11 5 12 5ZM22 11.5C21.17 11.5 20.45 12.18 20.3 12.91C19.83 13.31 19.22 13.5 18.62 13.5C18.09 13.5 17.57 13.35 17.11 13.05C16.4 12.59 15.54 12.37 14.68 12.37C13.82 12.37 12.95 12.59 12.25 13.05C11.79 13.35 11.26 13.5 10.74 13.5C10.21 13.5 9.69 13.35 9.22 13.05C8.52 12.59 7.66 12.37 6.8 12.37C5.94 12.37 5.08 12.59 4.37 13.05C3.91 13.35 3.38 13.5 2.86 13.5C2.26 13.5 1.65 13.31 1.18 12.91C1.03 12.18 0.31 11.5 -0.5 11.5V13.5C0.03 13.5 0.56 13.65 1.03 13.95C1.73 14.41 2.59 14.63 3.45 14.63C4.31 14.63 5.17 14.41 5.88 13.95C6.34 13.65 6.87 13.5 7.39 13.5C7.92 13.5 8.44 13.65 8.91 13.95C9.61 14.41 10.47 14.63 11.33 14.63C12.19 14.63 13.06 14.41 13.76 13.95C14.22 13.65 14.75 13.5 15.27 13.5C15.8 13.5 16.32 13.65 16.79 13.95C17.49 14.41 18.35 14.63 19.21 14.63C20.07 14.63 20.94 14.41 21.64 13.95C22.1 13.65 22.63 13.5 23.16 13.5V11.5H22ZM22 16.5C21.17 16.5 20.45 17.18 20.3 17.91C19.83 18.31 19.22 18.5 18.62 18.5C18.09 18.5 17.57 18.35 17.11 18.05C16.4 17.59 15.54 17.37 14.68 17.37C13.82 17.37 12.95 17.59 12.25 18.05C11.79 18.35 11.26 18.5 10.74 18.5C10.21 18.5 9.69 18.35 9.22 18.05C8.52 17.59 7.66 17.37 6.8 17.37C5.94 17.37 5.08 17.59 4.37 18.05C3.91 18.35 3.38 18.5 2.86 18.5C2.26 18.5 1.65 18.31 1.18 17.91C1.03 17.18 0.31 16.5 -0.5 16.5V18.5C0.03 18.5 0.56 18.65 1.03 18.95C1.73 19.41 2.59 19.63 3.45 19.63C4.31 19.63 5.17 19.41 5.88 18.95C6.34 18.65 6.87 18.5 7.39 18.5C7.92 18.5 8.44 18.65 8.91 18.95C9.61 19.41 10.47 19.63 11.33 19.63C12.19 19.63 13.06 19.41 13.76 18.95C14.22 18.65 14.75 18.5 15.27 18.5C15.8 18.5 16.32 18.65 16.79 18.95C17.49 19.41 18.35 19.63 19.21 19.63C20.07 19.63 20.94 19.41 21.64 18.95C22.1 18.65 22.63 18.5 23.16 18.5V16.5H22Z" />
              <path d="M8.5 7L5 9.5L6.5 11L8.5 9.5L11 13H13L10 8L8.5 7Z" />
            </svg>
          </div>

          {/* 404 Text */}
          <h1 className="font-outfit font-bold text-8xl md:text-9xl text-white/20 mb-4">
            404
          </h1>

          <h2 className="font-outfit font-bold text-2xl md:text-3xl text-white mb-4">
            Looks like you've drifted into deep waters...
          </h2>

          <p className="text-white/70 text-lg mb-8 max-w-md mx-auto">
            The page you're looking for doesn't exist or has been moved. Let's get you back to shallower waters!
          </p>

          <div className="flex flex-col sm:flex-row gap-4 justify-center">
            <Link to="/">
              <Button variant="white" size="lg" leftIcon={<FiHome />}>
                Back to Home
              </Button>
            </Link>
            <Link to="/programs">
              <Button variant="amber" size="lg" rightIcon={<FiArrowRight />}>
                View Programs
              </Button>
            </Link>
          </div>

          {/* Contact info */}
          <p className="mt-12 text-white/50 text-sm">
            Need help? Call us at{' '}
            <a
              href="tel:08120100634"
              className="text-cyan-light hover:text-white transition-colors"
            >
              0812 010 0634
            </a>
          </p>
        </div>
      </div>
    </>
  );
};

export default NotFoundPage;
