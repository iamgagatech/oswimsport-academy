import { FAQ } from '../types';

export const faqData: FAQ[] = [
  {
    id: 'faq-1',
    question: 'What ages do you teach?',
    answer: "We teach students from age 4 all the way to seniors. Whether you're enrolling a young child for their first swimming experience or you're an adult who has never learned to swim, we have a program for you. Our oldest student was in their 60s!",
    category: 'general',
  },
  {
    id: 'faq-2',
    question: "I've never been in a pool. Can I still learn?",
    answer: "Absolutely! The majority of our students are complete beginners who have never been in a pool before. Coach Olumide specializes in working with adults who have water phobia or zero swimming experience. His patience and understanding approach has helped hundreds of complete beginners become confident swimmers.",
    category: 'lessons',
  },
  {
    id: 'faq-3',
    question: 'How many sessions does it take to learn swimming?',
    answer: "Most students learn the basics within 8 sessions. Many are swimming and floating from their very first class! Our structured programs are designed to maximize progress at every session. However, the exact timeline depends on your goals, comfort level, and consistency. Some students prefer extended programs for stroke refinement and fitness.",
    category: 'lessons',
  },
  {
    id: 'faq-4',
    question: 'Where are lessons held?',
    answer: "Our main training facility is the outdoor pool at Pelican International Hotel on Chevron Drive, Lekki Peninsula II. The pool is well-maintained, clean, and provides an ideal learning environment. We also offer private home lessons if you have your own pool in Lekki, Chevron, Ajah, Ikoyi, or surrounding areas.",
    category: 'facilities',
  },
  {
    id: 'faq-5',
    question: 'What do I need to bring to lessons?',
    answer: "Please bring swimwear, a towel, and optionally a swim cap. We provide all necessary training equipment including kickboards, pool noodles, and other learning aids. Goggles are recommended but not required. Arrive 10 minutes early to change and prepare.",
    category: 'lessons',
  },
  {
    id: 'faq-6',
    question: 'Do you offer private one-on-one lessons?',
    answer: "Yes! Private 1-on-1 sessions with Coach Olumide are our premium option for the fastest results. You'll have his undivided attention and a fully customized training plan. Private lessons are ideal for adults with severe water phobia, those with specific goals, or anyone who prefers individual attention.",
    category: 'lessons',
  },
  {
    id: 'faq-7',
    question: 'Do you teach children?',
    answer: "Yes, we specialize in children's swimming from age 4 and up. Our kids program focuses on building early water confidence through fun, engaging, and age-appropriate teaching methods. We use games and positive reinforcement to make swimming enjoyable while teaching essential water safety skills.",
    category: 'lessons',
  },
  {
    id: 'faq-8',
    question: 'What about special needs learners?',
    answer: "We proudly provide adapted instruction for special needs learners. Coach Olumide has experience working with learners who require extra patience and modified teaching approaches. Every student is treated as an individual, and we adjust our methods to meet their unique needs.",
    category: 'lessons',
  },
  {
    id: 'faq-9',
    question: 'Do you offer home lessons?',
    answer: "Yes! If you have a private pool at home, Coach Olumide can come to you. We offer private home lessons across Lekki, Chevron, Ajah, Ikoyi, Sangotedo, and surrounding areas. Home lessons provide maximum privacy and convenience — no travel required!",
    category: 'lessons',
  },
  {
    id: 'faq-10',
    question: 'What is Aquagym?',
    answer: "Aquagym is a water-based fitness class that provides excellent exercise with minimal joint stress. Using the natural resistance of water, you'll tone muscles, improve cardiovascular health, and burn calories without the impact of traditional gym workouts. Perfect for fitness enthusiasts, those recovering from injuries, or anyone seeking a refreshing workout alternative.",
    category: 'general',
  },
  {
    id: 'faq-11',
    question: 'How do I book a session?',
    answer: "Booking is easy! You can call us at 0812 010 0634, send a WhatsApp message to +234 812 010 0634, or use our website booking form. We'll discuss your goals, recommend the best program, and schedule your first session. Appointment is required for all lessons.",
    category: 'booking',
  },
  {
    id: 'faq-12',
    question: 'What are your rates?',
    answer: "Our rates vary depending on the program type (group vs. private), number of sessions, and location (pool vs. home lessons). Please contact us directly for current pricing. We offer package discounts for multiple sessions, and family packages are available.",
    category: 'pricing',
  },
  {
    id: 'faq-13',
    question: 'Is the pool safe and clean?',
    answer: "Absolutely. We use the well-maintained outdoor pool at Pelican International Hotel. The pool is regularly cleaned, properly chlorinated, and meets all safety standards. Safety is our top priority, and all lessons include water safety fundamentals.",
    category: 'facilities',
  },
  {
    id: 'faq-14',
    question: 'Can my whole family learn together?',
    answer: "Yes! Family sessions are one of our most popular offerings. Parents and children can learn together, creating a wonderful bonding experience while everyone gains a life-saving skill. We offer special family package pricing — contact us for details.",
    category: 'lessons',
  },
  {
    id: 'faq-15',
    question: 'What is your cancellation policy?',
    answer: "We require at least 24 hours notice for cancellations or rescheduling. This allows us to offer your slot to another student. Sessions cancelled with less than 24 hours notice may be forfeited. We understand emergencies happen — please communicate with us and we'll work with you.",
    category: 'booking',
  },
];

export const getFAQByCategory = (category: FAQ['category']) =>
  faqData.filter((faq) => faq.category === category);
