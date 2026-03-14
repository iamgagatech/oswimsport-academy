import { NavItem } from '../types';

export const navigationData: NavItem[] = [
  { label: 'Home', href: '/' },
  { label: 'Programs', href: '/programs' },
  { label: 'About', href: '/about' },
  { label: 'Gallery', href: '/gallery' },
  { label: 'Schedule', href: '/schedule' },
  { label: 'Contact', href: '/contact' },
];

export const footerLinks = {
  quickLinks: [
    { label: 'Home', href: '/' },
    { label: 'Programs', href: '/programs' },
    { label: 'About Coach Olumide', href: '/about' },
    { label: 'Gallery', href: '/gallery' },
    { label: 'Book a Session', href: '/schedule' },
    { label: 'Contact Us', href: '/contact' },
  ],
  programs: [
    { label: 'Kids Swimming', href: '/programs#kids-swimming' },
    { label: 'Adult Lessons', href: '/programs#adult-beginner' },
    { label: 'Private Sessions', href: '/programs#private-sessions' },
    { label: 'Aquagym', href: '/programs#aquagym' },
    { label: 'Home Lessons', href: '/programs#private-home-lessons' },
  ],
};
