import { createScreen, type ProjectDetails } from './project';

export const PROJECT_DETAILS: readonly ProjectDetails[] = [
  {
    id: 'pharmacy-pos',
    role: 'Full-stack developer',
    status: 'Works locally from sale to report. The Windows installer is not built yet.',
    sourceCodeUrl: null,
    liveUrl: null,
    demo: [
      {
        title: 'Sell',
        caption: 'Scan a barcode or search by name or active ingredient. The invoice totals update with every item.',
        screen: createScreen('pharmacy-pos', 'Sale screen in Arabic with a medicine list and an invoice of two items.'),
      },
      {
        title: 'Print the receipt',
        caption: 'Every sale keeps its invoice, so staff can open and print it again at any time.',
        screen: createScreen('pharmacy-receipt', 'Invoice details in Arabic beside a preview of the printed receipt.'),
      },
      {
        title: 'Review sales',
        caption: 'Search old invoices, open one, and return items from it.',
        screen: createScreen('pharmacy-history', 'Sales history in Arabic with totals and a return button on each invoice.'),
      },
      {
        title: 'Watch the stock',
        caption: 'Low items and recent stock movements are the first thing the owner sees.',
        screen: createScreen('pharmacy-inventory', 'Stock overview in Arabic with totals, low stock items and recent movements.'),
      },
      {
        title: 'Catch expiring stock',
        caption: 'Medicines close to their expiry date are listed, so they can be discounted or returned before they become a loss.',
        screen: createScreen('pharmacy-stagnant', 'List of three medicines in Arabic with quantity, expiry date and actions.'),
      },
      {
        title: 'List what is missing',
        caption: 'The system collects shortages from the minimum stock or from past sales, and turns them into a purchase draft.',
        screen: createScreen('pharmacy-shortages', 'Shortages page in Arabic with one medicine below its minimum stock.'),
      },
      {
        title: 'Manage products',
        caption: 'The category, barcode, prices and minimum stock of every medicine are in one place.',
        screen: createScreen('pharmacy-products', 'Products table in Arabic with filters and prices.'),
      },
      {
        title: 'Record purchases',
        caption: 'Supplier invoices show what is paid, what is due and what was returned.',
        screen: createScreen('pharmacy-purchases', 'Purchases page in Arabic with payment totals and a table of invoices.'),
      },
      {
        title: 'Keep the suppliers',
        caption: 'Each supplier has a code, a contact and a status, so staff can reach them quickly.',
        screen: createScreen('pharmacy-suppliers', 'Suppliers table in Arabic with three active suppliers.'),
      },
      {
        title: 'Give staff access',
        caption: 'The owner adds employees and can stop an account.',
        screen: createScreen('pharmacy-employees', 'Employees table in Arabic with three active accounts.'),
      },
      {
        title: 'Read the reports',
        caption: 'Sales, profit, purchases and stock over a period the owner chooses.',
        screen: createScreen('pharmacy-reports', 'Reports page in Arabic with sales figures and charts.'),
      },
      {
        title: 'Adjust the pharmacy',
        caption: 'Receipts, printing, barcodes, currency, taxes and stock alerts are set by the owner.',
        screen: createScreen('pharmacy-settings', 'Settings page in Arabic with seven sections and the pharmacy profile form.'),
      },
    ],
    visit: {
      heading: 'I trained the staff who use it.',
      text: "A system pays off when the team knows how to use it. So I went to the pharmacy and trained the staff there, so each of them can work with confidence and does not have to wait for someone else.",
      photo: {
        source: 'ahmed/pharmacy-1420.webp',
        compactSource: 'ahmed/pharmacy-720.webp',
        description: 'Ahmed at the pharmacy, in front of the counter and the medicine shelves.',
      },
    },
    technologies: [
      'Angular',
      'TypeScript',
      'Tailwind CSS',
      'Signals-based state',
      'Auth interceptors',
      'NestJS',
      'MongoDB',
      'Electron',
    ],
    decisions: [
      {
        title: 'Everything runs on the pharmacy computer',
        reason: 'The Windows shell starts the database and the API locally, so selling does not depend on the internet.',
      },
      {
        title: 'Stock changes inside a transaction',
        reason: 'If one step of a sale fails, the whole sale is rolled back and the stock count stays true.',
      },
      {
        title: 'A sale carries its own key',
        reason: 'If the same request arrives twice, the first sale is returned instead of selling the items again.',
      },
      {
        title: 'The batch that expires first is sold first',
        reason: 'The seller does not have to think about it, and fewer medicines expire on the shelf.',
      },
    ],
    structure: [
      { path: 'front/core/https', purpose: 'One API file per resource, with adapters between server and screen shapes' },
      { path: 'front/core/service', purpose: 'State and rules for the sale, stock, purchases and reports' },
      { path: 'front/pages', purpose: 'A lazy module per page, from the sale screen to settings' },
      { path: 'back/modules', purpose: 'A NestJS module per area: catalog, inventory, sales, purchases, reports' },
      { path: 'desktop/main', purpose: 'Starts and stops the database, the API and the window in order' },
    ],
    state: {
      summary:
        'Each service keeps its data in private signals and shows a read-only view. Totals are computed from the cart, and the server has the last word on stock.',
      flow: ['Sale screen', 'PosService signals', 'Computed totals', 'Sales API', 'Database transaction'],
    },
  },
  {
    id: 'qimmat-dhofar',
    role: 'Angular developer',
    status: 'Working admin app connected to a REST API. The screens here use sample data.',
    sourceCodeUrl: 'https://github.com/Butalib/elmansory',
    liveUrl: null,
    demo: [
      {
        title: 'See the month',
        caption: 'Bookings by teacher, sales totals and the products that sell most, all on the first screen.',
        screen: createScreen('qimmat-dhofar-dashboard', 'Dashboard in Arabic with a bar chart of bookings, a ring chart and three totals.'),
      },
      {
        title: 'Follow orders',
        caption: 'Totals by status on top, then search, filters and the orders table.',
        screen: createScreen('qimmat-dhofar-orders', 'Orders page in Arabic with totals by status and a table of orders.'),
      },
      {
        title: 'Open an order',
        caption: 'Every order has its own page and link, where staff see the customer and the items, then accept or reject it.',
        screen: createScreen('qimmat-dhofar-order', 'Order details in Arabic with customer data, two items and the total.'),
      },
      {
        title: 'Manage reservations',
        caption: 'Each booking links a student, a teacher and a date.',
        screen: createScreen('qimmat-dhofar-reservations', 'Reservations table in Arabic filled with sample names.'),
      },
      {
        title: 'Manage students',
        caption: 'See the orders of each student and switch an account on or off.',
        screen: createScreen('qimmat-dhofar-students', 'Students table in Arabic with totals above it.'),
      },
      {
        title: 'Manage teachers',
        caption: 'Every teacher has a level, a subject and a count of booked sessions.',
        screen: createScreen('qimmat-dhofar-teachers', 'Teachers table in Arabic with subjects and booked sessions.'),
      },
      {
        title: 'Stock the store',
        caption: 'Booklets and stationery share one table with prices, quantity and status.',
        screen: createScreen('qimmat-dhofar-products', 'Stationery table in Arabic with prices, quantity and stock status.'),
      },
      {
        title: 'Follow the profit',
        caption: 'Cost, sales and profit for each product, so the owner knows what earns money.',
        screen: createScreen('qimmat-dhofar-profits', 'Profits page in Arabic with three totals and a table of products.'),
      },
      {
        title: 'Change the banners',
        caption: 'Upload the store banners, choose their place, and hide the ones that ended.',
        screen: createScreen('qimmat-dhofar-sliders', 'Five store banners in Arabic, each with a switch and a delete button.'),
      },
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'RxJS / BehaviorSubject',
      'Angular Material / CDK',
      'Angular HttpClient',
      'Auth interceptors',
      'JSON Server',
    ],
    decisions: [
      {
        title: 'One CRUD service for every resource',
        reason: 'Orders, students and products extend the same class, so a new resource needs a few lines and behaves like the rest.',
      },
      {
        title: 'Order details moved from a dialog to a page',
        reason: 'A page has its own address, survives a refresh, and gives the order a clear start and end.',
      },
      {
        title: 'One source of truth for orders',
        reason: 'After the requirements changed, every screen reads the same list, so an accepted order updates everywhere.',
      },
      {
        title: 'The guard runs before the code loads',
        reason: 'Visitors who are not admins never download the dashboard.',
      },
    ],
    structure: [
      { path: 'core/service/data', purpose: 'The HTTP wrapper and the shared CRUD class' },
      { path: 'core/interceptor', purpose: 'Token, loading state and server wake-up handling' },
      { path: 'layout-module', purpose: 'Header, sidebar and the routed page' },
      { path: 'pages', purpose: 'A lazy module per feature: orders, products, users, levels' },
      { path: 'pages/shared', purpose: 'Tables and actions used by several features' },
    ],
    state: {
      summary:
        'Each resource service holds its list in a BehaviorSubject. The list changes only after the server answers, and a refresh event reloads it.',
      flow: ['Page', 'OrdersService', 'Shared CRUD class', 'REST API', 'BehaviorSubject', 'Every open screen'],
    },
  },
  {
    id: 'zubair',
    role: 'Angular developer',
    status: 'Catalog, product pages, cart and checkout steps work. Account and wishlist pages are not finished.',
    sourceCodeUrl: 'https://github.com/Butalib/zubair',
    liveUrl: null,
    demo: [
      {
        title: 'Arrive',
        caption: 'Customers see the current offers as soon as the store opens.',
        screen: createScreen('zubair-home', 'Store home page in Arabic with campaign banners.'),
      },
      {
        title: 'Browse products',
        caption: 'Filter by category, search, and add to the cart from the list.',
        screen: createScreen('zubair-products', 'Product list in Arabic with filters and prices.'),
      },
      {
        title: 'Open a product',
        caption: 'Photos, description, stock and quantity on one page, so the choice is easy.',
        screen: createScreen('zubair-product', 'Product page in Arabic with a photo, the price and an add to cart button.'),
      },
      {
        title: 'Shop by category',
        caption: 'Every care category opens beside its products.',
        screen: createScreen('zubair-categories', 'Categories page in Arabic with a list of categories and their products.'),
      },
      {
        title: 'Shop by brand',
        caption: 'Visitors who trust a brand can start from it.',
        screen: createScreen('zubair-brands', 'Brands page in Arabic with six brand logos.'),
      },
      {
        title: 'Check out',
        caption: 'Checkout is five clear steps, and no order is confirmed without a delivery address.',
        screen: createScreen('zubair-cart', 'Cart in Arabic with five steps and three products.'),
      },
      {
        title: 'Choose a consultation',
        caption: 'Visitors choose between a free and a paid skin consultation.',
        screen: createScreen('zubair-consultations', 'Consultations page in Arabic with two kinds of consultation.'),
      },
      {
        title: 'Book it',
        caption: 'The paid consultation explains what is included before the visitor subscribes.',
        screen: createScreen('zubair-consultation-form', 'Paid consultation page in Arabic with its price and what it includes.'),
      },
      {
        title: 'Sign in',
        caption: 'Customers sign in with their phone number.',
        screen: createScreen('zubair-login', 'Sign-in page in Arabic with phone and password fields.'),
      },
    ],
    technologies: ['Angular', 'TypeScript', 'Signals-based state', 'REST APIs', 'Auth interceptors', 'Reactive Forms', 'SSR'],
    decisions: [
      {
        title: 'The cart is saved in the browser',
        reason: 'A visitor can reload or come back later and still find the products and the coupon.',
      },
      {
        title: 'An expired session renews itself',
        reason: 'The system renews the sign-in and repeats the request, so the customer does not notice.',
      },
      {
        title: 'Two ways of rendering',
        reason: 'Fixed pages are ready in advance, so they open fast. Pages that need the API load in the browser, so a slow API cannot block the server.',
      },
    ],
    structure: [
      { path: 'core/services', purpose: 'Auth, cart, address and the HTTP wrapper' },
      { path: 'core/interceptor', purpose: 'Token and session refresh' },
      { path: 'layout', purpose: 'Navigation bar, sidebar, footer and cart drawer' },
      { path: 'pages', purpose: 'A lazy module per area: products, brands, cart, consultations' },
    ],
    state: {
      summary:
        'CartService owns the items and the coupon in signals. The totals are computed from them, and every change is written to the browser storage.',
      flow: ['Add to cart', 'CartService signals', 'Computed summary', 'Bar badge, drawer and cart page'],
    },
  },
  {
    id: 'learnova',
    role: 'Angular developer',
    status: 'The public site is built. The student, teacher and admin apps are still scaffolds.',
    sourceCodeUrl: null,
    liveUrl: null,
    demo: [
      {
        title: 'Meet the teacher',
        caption: 'The home page introduces the teacher, the subject and the way of teaching.',
        screen: createScreen('learnova-home', 'Home page of a physics teacher in Arabic, with his photo and a courses button.'),
      },
      {
        title: 'Sign in',
        caption: 'Every academy shows its own name and identity on the same pages.',
        screen: createScreen('learnova-login', 'Student sign-in page of an academy in Arabic.'),
      },
      {
        title: 'Find a course',
        caption: 'Search the courses and packages. An academy with nothing published gets a clear empty page.',
        screen: createScreen('learnova-catalog', 'Catalog page in Arabic with a search field and an empty state.'),
      },
    ],
    technologies: ['Angular', 'TypeScript', 'Signals-based state', 'Angular HttpClient', 'Auth interceptors', 'Reactive Forms', 'SSR'],
    decisions: [
      {
        title: 'One app for all academies',
        reason: 'The address decides which academy is shown, so a new one needs data and not a new build.',
      },
      {
        title: 'Academy pages render on the server',
        reason: 'Each academy has different content, and search engines should receive the finished page.',
      },
      {
        title: 'One token refresh at a time',
        reason: 'When several requests expire together they wait for the same refresh instead of each asking for one.',
      },
    ],
    structure: [
      { path: 'projects', purpose: 'Four apps in one workspace: public site, student, teacher and admin' },
      { path: 'core/services', purpose: 'Tenant, home, catalog, details and session' },
      { path: 'core/http', purpose: 'One typed service for every request' },
      { path: 'core/models/api', purpose: 'The server shapes, separate from the screen models' },
    ],
    state: {
      summary:
        'Each service owns its data and its load status. The page asks for one computed view, loading, error, empty or content, and never keeps a copy.',
      flow: ['Address', 'TenantService', 'CatalogService signals', 'Computed view', 'Page'],
    },
  },
  {
    id: 'dr-makram',
    role: 'Angular developer',
    status: 'All pages are built and prerendered.',
    sourceCodeUrl: null,
    liveUrl: null,
    demo: [
      {
        title: 'Meet the doctor',
        caption: 'The home page says who the doctor is and offers a booking straight away.',
        screen: createScreen('makram-home', 'Clinic home page in Arabic with the doctor\'s photo and a booking button.'),
      },
      {
        title: 'See the specialties',
        caption: 'Four specialties lead the patient to the right page.',
        screen: createScreen('makram-specialties', 'Specialties page in Arabic starting with knee surgery.'),
      },
      {
        title: 'Read about a specialty',
        caption: 'Each specialty has its own page with cases, procedures and common questions.',
        screen: createScreen('makram-specialty', 'Knee specialty page in Arabic with a drawing of the joint.'),
      },
      {
        title: 'Find an article',
        caption: 'Search the medical articles by title or symptom.',
        screen: createScreen('makram-articles', 'Medical articles page in Arabic with a search field.'),
      },
      {
        title: 'Know his background',
        caption: 'The doctor\'s experience and approach, so patients feel at ease before they book.',
        screen: createScreen('makram-about', 'About page in Arabic with the doctor\'s photo.'),
      },
      {
        title: 'Check the qualifications',
        caption: 'Degrees and fellowships on a timeline.',
        screen: createScreen('makram-qualifications', 'Qualifications page in Arabic with a timeline.'),
      },
      {
        title: 'Book a visit',
        caption: 'The form prepares a WhatsApp message for the clinic. The number in this screen is a sample.',
        screen: createScreen('makram-contact', 'Contact page in Arabic with opening hours and a booking form.'),
      },
    ],
    technologies: ['Angular', 'TypeScript', 'CSS3 / SCSS', 'Signals-based state', 'SSR'],
    decisions: [
      {
        title: 'Every page is prerendered',
        reason: 'The content rarely changes, so visitors and search engines get finished pages without a server.',
      },
      {
        title: 'The clinic is described to search engines',
        reason: 'Structured data links the doctor, the clinic and each page, so results can show the right details.',
      },
      {
        title: 'Booking opens WhatsApp',
        reason: 'The form writes the message for the patient, and the clinic answers where it already works.',
      },
    ],
    structure: [
      { path: 'core/config', purpose: 'Clinic name, address and contacts in one file' },
      { path: 'core/data', purpose: 'Specialties and articles as typed content' },
      { path: 'core/seo', purpose: 'Structured data for each page' },
      { path: 'pages', purpose: 'A lazy module per page' },
    ],
    state: {
      summary: 'The content is fixed and typed, so there is almost nothing to store. Signals cover the menu, the article filter and the booking form.',
      flow: ['Typed content', 'Page', 'Signal for the open filter or form'],
    },
  },
  {
    id: 'gelokit-admin',
    role: null,
    status: 'The interface is built on sample data and is not connected to an API.',
    sourceCodeUrl: null,
    liveUrl: null,
    demo: [
      {
        title: 'Sign in',
        caption: 'The admin signs in from a page that also switches the language.',
        screen: createScreen('gelokit-login', 'Sign-in page with email and password fields.'),
      },
      {
        title: 'Start with what is waiting',
        caption: 'The dashboard counts the recipes by status and leads to the pending ones.',
        screen: createScreen('gelokit-dashboard', 'Dashboard with recipe totals and recent submissions.'),
      },
      {
        title: 'Filter the recipes',
        caption: 'Search by recipe or instructor, then narrow by status, category or date.',
        screen: createScreen('gelokit-recipes', 'Recipe table with search and three filters.'),
      },
    ],
    technologies: ['Angular', 'TypeScript', 'CSS3 / SCSS', 'Signals-based state', 'Reactive Forms'],
    decisions: [
      {
        title: 'One service owns the recipes',
        reason: 'Approving a recipe updates the totals, the table and the details page without extra code.',
      },
      {
        title: 'Filters live in one object',
        reason: 'Search, status, category and date change together, and resetting them is one call.',
      },
      {
        title: 'Direction follows the language',
        reason: 'Switching to Arabic changes the text and the page direction from one place.',
      },
    ],
    structure: [
      { path: 'core/services', purpose: 'Recipe state and language state' },
      { path: 'core/data', purpose: 'Sample recipes' },
      { path: 'pages', purpose: 'Lazy modules for sign-in, the shell and recipes, each with its own translations' },
      { path: 'shared', purpose: 'Brand mark and icons' },
    ],
    state: {
      summary: 'Recipes and filters are two signals. Totals and categories are computed, so they can never disagree with the list.',
      flow: ['Approve or reject', 'RecipeStateService signal', 'Computed totals', 'Dashboard and table'],
    },
  },
  {
    id: 'nusq',
    role: null,
    status: 'The web version and the mobile version are both built.',
    sourceCodeUrl: null,
    liveUrl: null,
    demo: [
      {
        title: 'Paste mixed text',
        caption: 'Arabic reads from the right while code, links and file names keep their own direction.',
        screen: createScreen('nusq-app', 'Mixed text and its formatted result with a table, in the dark theme.'),
      },
      {
        title: 'Copy or export',
        caption: 'Take the result as Markdown, text, PDF or Word. There is a light theme too.',
        screen: createScreen('nusq-light', 'The same text in the light theme.'),
      },
    ],
    technologies: ['JavaScript', 'HTML5', 'CSS3 / SCSS', 'Angular', 'TypeScript', 'Ionic / Capacitor'],
    decisions: [
      {
        title: 'Nothing leaves the browser',
        reason: 'People paste private work into a tool like this, so there is no upload and no account.',
      },
      {
        title: 'No framework in the web version',
        reason: 'It is one page. Plain modules load fast and need no build step.',
      },
      {
        title: 'Text rules stay apart from the page',
        reason: 'The direction and Markdown code does not touch the screen, which made the mobile version possible.',
      },
    ],
    structure: [
      { path: 'js/services', purpose: 'Direction, Markdown, export and translations' },
      { path: 'js/ui', purpose: 'One file per behaviour of the page' },
      { path: 'nusuq/core', purpose: 'The same rules as typed Angular services in the mobile version' },
    ],
    state: {
      summary: 'The text is the only state. Every change runs the same steps again and draws the result.',
      flow: ['Text', 'Detect direction', 'Isolate code and links', 'Preview or export'],
    },
  },
  {
    id: 'tasky',
    role: null,
    status: 'A finished practice project. Login checks a local user list and is not real authentication.',
    sourceCodeUrl: 'https://github.com/Butalib/tasky-angular',
    liveUrl: null,
    demo: [
      {
        title: 'Create an account',
        caption: 'The form checks the fields and the matching password before it sends.',
        screen: createScreen('tasky-register', 'Registration form with name, email, password and an image field.'),
      },
      {
        title: 'Log in',
        caption: 'Guards send guests to the login page and keep members out of it.',
        screen: createScreen('tasky-login', 'Login form next to a drawing of a lock.'),
      },
      {
        title: 'Work through the list',
        caption: 'Search, filter by status, and complete or delete a task.',
        screen: createScreen('tasky-tasks', 'Task list with two completed tasks and three open ones.'),
      },
      {
        title: 'Add a task',
        caption: 'A small dialog takes the title and the description.',
        screen: createScreen('tasky-add', 'Dialog for a new task above the task list.'),
      },
      {
        title: 'Edit a task',
        caption: 'The same dialog opens with the task already filled in.',
        screen: createScreen('tasky-edit', 'Dialog for editing a task above the task list.'),
      },
    ],
    technologies: ['Angular', 'TypeScript', 'RxJS / BehaviorSubject', 'Reactive Forms', 'Angular HttpClient', 'JSON Server'],
    decisions: [
      {
        title: 'The list updates after the server answers',
        reason: 'The screen never shows a task that was not saved.',
      },
      {
        title: 'One service talks to the server',
        reason: 'Pages ask the task service, and the address of the API lives in one place.',
      },
      {
        title: 'Two guards instead of checks in pages',
        reason: 'Access rules sit on the routes, so pages only show their content.',
      },
    ],
    structure: [
      { path: 'core/services', purpose: 'API, auth, tasks and the loader' },
      { path: 'core/guard', purpose: 'Member and guest guards' },
      { path: 'modules', purpose: 'Auth, tasks and shared interface parts' },
    ],
    state: {
      summary: 'TaskService keeps the list in a BehaviorSubject and replaces it after each successful request.',
      flow: ['Task form', 'TaskService', 'JSON Server', 'BehaviorSubject', 'List'],
    },
  },
  {
    id: 'cinemaverse',
    role: 'Angular developer',
    status: 'The admin side covers the whole cinema. The visitor side has its home page so far. The screens here use sample films.',
    sourceCodeUrl: 'https://github.com/Butalib/cinmaVerse',
    liveUrl: 'https://butalib.github.io/cinmaVerse/',
    demo: [
      {
        title: 'Open the cinema',
        caption: 'Visitors meet a featured film as soon as the page opens.',
        screen: createScreen('cinemaverse-home', 'Dark home page with a featured film and a button to get tickets.'),
      },
      {
        title: 'See what is showing',
        caption: 'Films can be narrowed by screen format.',
        screen: createScreen('cinemaverse-movies-user', 'Now showing section with three film posters and format filters.'),
      },
      {
        title: 'Read the numbers',
        caption: 'Revenue, bookings and seat occupancy for the admin.',
        screen: createScreen('cinemaverse-dashboard', 'Admin dashboard with four totals, a revenue chart and a bookings chart.'),
      },
      {
        title: 'Manage movies',
        caption: 'Add, edit and sort films, with genre, rating and release status.',
        screen: createScreen('cinemaverse-movies', 'Movies table with totals above it.'),
      },
      {
        title: 'Plan the showtimes',
        caption: 'A showtime joins a film, a branch, a hall and a price.',
        screen: createScreen('cinemaverse-showtimes', 'Showtimes table with halls, dates, prices and seats.'),
      },
      {
        title: 'Follow bookings',
        caption: 'Filter by status, date or amount, and change a booking from the table.',
        screen: createScreen('cinemaverse-bookings', 'Bookings table with seats, amounts and statuses.'),
      },
      {
        title: 'Create a booking',
        caption: 'Choose a showtime and seats while the summary counts the total.',
        screen: createScreen('cinemaverse-add-booking', 'Booking form beside a summary of seats and price.'),
      },
      {
        title: 'Manage tickets',
        caption: 'Search the tickets, filter them, and export the list.',
        screen: createScreen('cinemaverse-tickets', 'Tickets table with statuses and customers.'),
      },
      {
        title: 'Check in at the door',
        caption: 'Staff scan the code on a ticket, or type it.',
        screen: createScreen('cinemaverse-checkin', 'Quick check-in dialog with a ticket code field.'),
      },
      {
        title: 'Follow payments',
        caption: 'Completed, pending and failed payments in one table.',
        screen: createScreen('cinemaverse-payments', 'Payments table with amounts and statuses.'),
      },
      {
        title: 'Run several branches',
        caption: 'Every branch, with its halls and capacity, in one table.',
        screen: createScreen('cinemaverse-branches', 'Branches table with halls, capacity and status.'),
      },
      {
        title: 'Manage users',
        caption: 'Roles and account status for staff and customers.',
        screen: createScreen('cinemaverse-users', 'Users table with roles and statuses.'),
      },
    ],
    technologies: [
      'Angular',
      'TypeScript',
      'Bootstrap',
      'Chart.js',
      'Signals-based state',
      'RxJS / BehaviorSubject',
      'Reactive Forms',
      'Angular HttpClient',
      'Auth interceptors',
    ],
    decisions: [
      {
        title: 'The role decides which side opens',
        reason: 'Guards read the role from the session, so a visitor cannot open the admin side by typing its address.',
      },
      {
        title: 'Pages talk to a facade',
        reason: 'The facade owns the filters, the page number and the loading state, so the page only shows them.',
      },
      {
        title: 'Search waits for the typing to stop',
        reason: 'Filters are joined and delayed for a moment, and an older request is dropped when a newer one starts, so staff only see the latest result.',
      },
      {
        title: 'Every area loads on demand',
        reason: 'Each page is a lazy route, so signing in does not download the whole admin side.',
      },
    ],
    structure: [
      { path: 'core/auth', purpose: 'Session, token storage and the sign-in guard' },
      { path: 'core/http', purpose: 'One client for every request' },
      { path: 'features/admin/features', purpose: 'A folder per area: movies, showtimes, bookings, payments, tickets' },
      { path: 'features/user', purpose: 'The visitor side' },
      { path: 'shared', purpose: 'Layout and interface parts used by both sides' },
    ],
    state: {
      summary:
        'Facades keep filters and paging in signals. The query is computed from them, turned into a stream, and the table shows the latest answer.',
      flow: ['Filter', 'BookingsFacade signals', 'Computed query', 'Bookings API', 'Table'],
    },
  },
  {
    id: 'hotel',
    role: 'Web developer',
    status: 'Finished and live. The page presents the app; the app itself is a separate product.',
    sourceCodeUrl: 'https://github.com/Butalib/Hotel-Fnadeq',
    liveUrl: 'https://butalib.github.io/Hotel-Fnadeq/',
    demo: [
      {
        title: 'Understand the offer',
        caption: 'The first screen says what the app does and offers a free trial.',
        screen: createScreen('hotel-home', 'Landing page in Arabic with a hotel reception photo and a free trial button.'),
      },
      {
        title: 'Scan the features',
        caption: 'Eight cards cover bookings, guests, staff, accounts and reports.',
        screen: createScreen('hotel-features', 'Eight features of the app in Arabic, each with an icon.'),
      },
      {
        title: 'Take the tour',
        caption: 'A slider walks through the app in eight steps, each with its screen.',
        screen: createScreen('hotel-tour', 'First step of the tour in Arabic, beside a screenshot of the rooms page.'),
      },
      {
        title: 'Compare the prices',
        caption: 'Three subscriptions show what each one includes.',
        screen: createScreen('hotel-prices', 'Three subscription cards in Arabic with their prices.'),
      },
    ],
    technologies: ['HTML5', 'CSS3 / SCSS', 'JavaScript'],
    decisions: [
      {
        title: 'No framework',
        reason: 'It is one page of fixed content, so plain HTML, CSS and a short script are enough.',
      },
      {
        title: 'The tour uses a slider component',
        reason: 'Swiper handles touch and right-to-left movement, so the script only connects the buttons.',
      },
      {
        title: 'Written for Arabic first',
        reason: 'The page is right to left from the start, not an English layout that was mirrored.',
      },
    ],
    structure: [
      { path: 'index.html', purpose: 'The whole page, from the first screen to the contacts' },
      { path: 'assets/master.css', purpose: 'Layout, colours and screen sizes' },
      { path: 'assets/js/master.js', purpose: 'The phone menu and the tour buttons' },
    ],
    state: {
      summary: 'There is no data to store. The script keeps the menu open or closed and tells the slider which step to show.',
      flow: ['Button', 'Script', 'Menu or slider'],
    },
  },
];
