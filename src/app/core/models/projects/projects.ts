import { createScreen, type Project } from './project';

export const PROJECTS: readonly Project[] = [
  {
    id: 'pharmacy-pos',
    title: 'Pharmacy POS',
    category: 'Operations system',
    icon: 'pill',
    summary:
      'The pharmacy keeps selling when the internet is down, and the owner sees stock, expiry dates, returns, suppliers and profit in one place.',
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
      'One dashboard for an education store, where the team follows orders, reservations, products, students and teachers, and sees the profit on each product.',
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
      'An Arabic care store where customers find a product by category or brand, book a consultation, and come back to a cart that is still full.',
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
      'One system for a cinema: visitors see what is showing, and staff run movies, showtimes, bookings, payments and tickets.',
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
      'Every academy gets its own address, courses and packages on one platform, without building a new site for each.',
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
      'Patients of an orthopedic clinic find their specialty, read about their condition, and book through WhatsApp.',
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
      'Hotel owners understand the app from one page: its features, a guided tour of the screens, and the prices, before they try it.',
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
      'The review team sees which recipes are waiting, then approves or rejects each one from the same place. In English and Arabic.',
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
      'Text that mixes Arabic and English becomes easy to read, with code and links in place, and nothing leaves the browser.',
    cover: createScreen('nusq-app', 'Mixed Arabic and English text on one side and its formatted result with a table on the other.'),
    madeFor: 'Freelance work',
    isFeatured: false,
  },
  {
    id: 'tasky',
    title: 'Tasky',
    category: 'Task management',
    icon: 'checklist',
    summary: 'All your tasks in one list: search it, filter it by status, and see what is still open.',
    cover: createScreen('tasky-tasks', 'Task list with search, a status filter, and buttons to complete, edit or delete each task.'),
    madeFor: 'MD Soft',
    isFeatured: false,
  },
];
