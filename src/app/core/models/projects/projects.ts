import { createScreen, type Project } from './project';

export const PROJECTS: readonly Project[] = [
  {
    id: 'pharmacy-pos',
    title: 'Pharmacy POS',
    category: 'Operations system',
    icon: 'pill',
    summary:
      'A point of sale that runs a pharmacy without internet: sales, stock with batches and expiry dates, returns, suppliers and reports.',
    cover: createScreen('pharmacy-pos', 'Pharmacy sale screen in Arabic: medicine list with stock, and an invoice with two items.'),
    madeFor: 'Freelance work',
    isFeatured: true,
  },
  {
    id: 'qimmat-dhofar',
    title: 'قمة ظفار',
    category: 'Education admin',
    icon: 'box',
    summary:
      'An admin dashboard for an education store: orders, reservations, products, students and teachers.',
    cover: createScreen('qimmat-dhofar-dashboard', 'Dashboard in Arabic with a bookings chart and the main totals.'),
    madeFor: 'MD Soft',
    isFeatured: true,
  },
  {
    id: 'zubair',
    title: 'Zubair',
    category: 'Medical e-commerce',
    icon: 'cart',
    summary:
      'An Arabic care store: catalog, brands, product pages, consultations, and a five-step cart that stays after a reload.',
    cover: createScreen('zubair-home', 'Zubair store home page in Arabic, with campaign banners and a button to start shopping.'),
    madeFor: 'MD Soft',
    isFeatured: true,
  },
  {
    id: 'cinemaverse',
    title: 'Cinemaverse',
    category: 'Cinema booking',
    icon: 'screen',
    summary:
      'A cinema system with two sides: visitors see what is showing, and staff run movies, showtimes, bookings, payments and tickets.',
    cover: createScreen('cinemaverse-home', 'Dark home page with a featured film, its description and a button to get tickets.'),
    madeFor: null,
    isFeatured: true,
  },
  {
    id: 'learnova',
    title: 'Learnova',
    category: 'Education platform',
    icon: 'education',
    summary:
      'The public site of an education platform where every academy gets its own address, courses and packages from one app.',
    cover: createScreen('learnova-home', 'Home page of a physics teacher\'s academy in Arabic, with the teacher beside his name.'),
    madeFor: null,
    isFeatured: false,
  },
  {
    id: 'dr-makram',
    title: 'Dr. Makram clinic',
    category: 'Clinic website',
    icon: 'clinic',
    summary:
      'An Arabic website for an orthopedic clinic, with specialties, medical articles and booking through WhatsApp.',
    cover: createScreen('makram-home', 'Clinic home page in Arabic with the doctor\'s photo, a booking button and years of experience.'),
    madeFor: 'Freelance work',
    isFeatured: false,
  },
  {
    id: 'hotel',
    title: 'Hotel (فنادق)',
    category: 'Product landing page',
    icon: 'home',
    summary:
      'An Arabic landing page for a hotel management app: its features, a guided tour of the screens, and the subscription prices.',
    cover: createScreen('hotel-home', 'Landing page in Arabic with a hotel reception photo and a free trial button.'),
    madeFor: 'MD Soft',
    isFeatured: false,
  },
  {
    id: 'gelokit-admin',
    title: 'Gelokit Admin',
    category: 'Admin dashboard',
    icon: 'plate',
    summary:
      'A dashboard for reviewing recipes: filter the submissions, open one, then approve or reject it. In English and Arabic.',
    cover: createScreen('gelokit-dashboard', 'Dashboard with recipe totals by status and a table of recent submissions.'),
    madeFor: null,
    isFeatured: false,
  },
  {
    id: 'nusq',
    title: 'Nusq',
    category: 'Text tool',
    icon: 'direction',
    summary:
      'A browser tool that fixes text mixing Arabic and English, keeps code and links readable, and previews Markdown.',
    cover: createScreen('nusq-app', 'Mixed Arabic and English text on one side and its formatted result with a table on the other.'),
    madeFor: 'Freelance work',
    isFeatured: false,
  },
  {
    id: 'tasky',
    title: 'Tasky',
    category: 'Task management',
    icon: 'checklist',
    summary: 'A task list with login, search, a status filter, and adding, editing and deleting tasks.',
    cover: createScreen('tasky-tasks', 'Task list with search, a status filter, and buttons to complete, edit or delete each task.'),
    madeFor: 'MD Soft',
    isFeatured: false,
  },
];
