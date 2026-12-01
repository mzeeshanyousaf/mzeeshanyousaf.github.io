import type { Project } from '../types/portfolio';

export const projects: Project[] = [
  {
    slug: 'freelance-marketplace-react-native',
    title: 'Commercial Freelance Service & Job Marketplace + React Native App',
    year: '2026',
    category: 'Headless & Mobile',
    role: 'WordPress & Mobile Product Engineer',
    summary:
      'Architected and delivered a commercial WordPress freelance service & job marketplace paired with a production cross-platform React Native companion app (iOS & Android). Connected web and mobile clients via custom, versioned WordPress REST API endpoints supporting real-time job feeds, proposals, milestone workflows, and messaging—accelerated with AI-powered engineering workflows (Claude, Antigravity, and Cursor).',
    challenge:
      'Synchronizing complex multi-role marketplace state—employer job postings, freelancer service packages, proposal negotiations, wallet transactions, and live messaging—across web and mobile without REST latency or tight theme coupling.',
    outcome:
      'Built a modular OOP PHP 8+ WordPress backend adhering to WPCS/PHPCS with optimized MySQL schemas and secure JWT-authenticated REST APIs, paired with a responsive React Native mobile app delivering unified web-to-mobile parity across iOS and Android.',
    metrics: [
      { value: 'iOS + Android', label: 'Production React Native companion app' },
      { value: '< 220ms', label: 'Authenticated WordPress REST API response' },
      { value: '95+', label: 'Lighthouse score & WPCS/PHPCS compliant backend' },
    ],
    stack: ['React Native', 'WordPress REST API', 'PHP 8+ (OOP)', 'TypeScript', 'MySQL Indexing', 'Claude / Antigravity / Cursor'],
    image: '/projects/freelance-marketplace-mobile.png',
    tags: ['React Native', 'Commercial Product', 'Freelance Marketplace', 'WordPress REST API'],
  },
  {
    slug: 'wordpress-platform-builder',
    title: 'Commercial WordPress Platform Builder & REST API Ecosystem',
    year: '2026',
    category: 'Plugins & APIs',
    role: 'WordPress Product Engineer',
    summary:
      'Engineered a modular commercial WordPress platform builder enabling businesses to launch scalable directories, service hubs, and custom workflows out of the box. Built on clean OOP PHP 8+ plugin architecture, custom Gutenberg blocks (React, TypeScript, Tailwind CSS), and versioned REST APIs for web and mobile extensibility.',
    challenge:
      'Traditional all-in-one WordPress themes suffer from tightly coupled templates, heavy database bloat, and fragile updates that break customizations at scale.',
    outcome:
      'Architected a decoupled, update-safe OOP plugin and Gutenberg block ecosystem with indexed queries, caching, CI/CD checks, and AI-powered boilerplate workflows (Claude, Antigravity, and Cursor)—maintaining sub-250ms TTFB and 95+ Lighthouse scores.',
    metrics: [
      { value: 'Sub-250ms', label: 'Core & API TTFB under load' },
      { value: '95+', label: 'Lighthouse performance score' },
      { value: 'WPCS', label: 'Modular OOP & PHPCS-verified architecture' },
    ],
    stack: ['PHP 8+ (OOP)', 'Gutenberg & React', 'TypeScript', 'WordPress REST API', 'Tailwind CSS', 'Docker & CI/CD'],
    image: '/projects/platform-builder-ecosystem.png',
    tags: ['Platform Builder', 'Commercial WordPress', 'OOP PHP', 'REST API'],
  },
  {
    slug: 'buddyboss-sports-community',
    title: 'BuddyBoss Sports Community Platform',
    year: '2025',
    category: 'Plugins & APIs',
    role: 'Full-Stack WordPress & PHP Developer',
    summary:
      'Engineered and customized a large-scale BuddyBoss community platform tailored for sports organizations, players, and local clubs. Built bespoke plugin extensions, customized community profiles, optimized user feeds, and overrode native BuddyBoss templates to deliver a high-performance interactive ecosystem.',
    challenge:
      'Handling high-density sports statistics and club rosters across thousands of simultaneous members led to database bottlenecks on standard BuddyBoss hooks and template renders.',
    outcome:
      'Engineered an update-safe OOP plugin architecture with clean template overrides, dedicated caching, and optimized MySQL queries that reduced directory load latency by 65%.',
    metrics: [
      { value: '< 200ms', label: 'Feed & directory query response' },
      { value: '10k+', label: 'Active athletes & club members' },
      { value: '100%', label: 'Update-safe core overrides' },
    ],
    stack: ['PHP (OOP)', 'BuddyBoss', 'WordPress Core', 'MySQL', 'REST APIs'],
    image: '/projects/sports-community.png',
    tags: ['WordPress', 'BuddyBoss', 'Custom Plugins', 'OOP PHP'],
  },
  {
    slug: 'vacation-rental-booking-engine',
    title: 'Enterprise Vacation Rental & Real-Time Booking Engine',
    year: '2025',
    category: 'Plugins & APIs',
    role: 'WordPress & API Integration Developer',
    summary:
      'Architected and engineered a custom vacation rental platform integrated directly with Streamline VRS (Vacation Rental Software). Developed custom backend sync scripts and API bridges to dynamically handle property listings, real-time pricing calendars, multi-room availability queries, and automated reservation workflows without sacrificing site speed.',
    challenge:
      'Frequent external API calls for seasonal pricing, dynamic cleaning fees, and live calendar holds caused slow page loads and hit partner rate limits during peak booking periods.',
    outcome:
      'Implemented an asynchronous transient caching layer reducing external API latency by 60%, paired with fast multi-attribute AJAX filtering across hundreds of listings.',
    metrics: [
      { value: '−60%', label: 'External API latency' },
      { value: '100%', label: 'Real-time calendar sync accuracy' },
      { value: '4.9★', label: 'Guest booking experience rating' },
    ],
    stack: ['PHP 8+', 'Streamline VRS API', 'AJAX Filtering', 'WordPress Hooks', 'Caching'],
    image: '/projects/vacation-rental.png',
    tags: ['API Integration', 'Booking Engine', 'AJAX', 'PHP OOP'],
  },
  {
    slug: 'rv-automotive-marketplace',
    title: 'Enterprise RV & Automotive Marketplace Platform',
    year: '2025',
    category: 'Themes & Frontend',
    role: 'Full-Stack WordPress Developer',
    summary:
      'Engineered a bespoke, high-performance WordPress vehicle marketplace tailored for dynamic inventory browsing, interactive floor plan visualizers, and detailed technical specifications. Built a custom theme from the ground up to handle high-density inventory data, multi-attribute AJAX filtering, and 360-degree media integration.',
    challenge:
      'Showcasing deep technical specs (tank capacities, chassis types, slide-outs, hitch weights) across thousands of units without sacrificing mobile page speeds or search fluidity.',
    outcome:
      'Built a lightweight custom theme with indexed multi-facet taxonomy queries, rendering real-time filtered results in under 300ms without page reloads.',
    metrics: [
      { value: '300ms', label: 'Multi-attribute search response' },
      { value: '5,000+', label: 'Vehicle inventory models managed' },
      { value: '360°', label: 'Virtual tour media integration' },
    ],
    stack: ['WordPress Core', 'Custom Post Types', 'PHP (OOP)', 'AJAX Filters', 'ACF'],
    image: '/projects/rv-marketplace.png',
    tags: ['Custom Theme', 'Automotive', 'AJAX', 'ACF'],
  },
  {
    slug: 'shopify-ecommerce-migration',
    title: 'WordPress to Shopify Enterprise Migration & Custom Theme Architecture',
    year: '2024',
    category: 'Migrations & Systems',
    role: 'Full-Stack & Migration Developer',
    summary:
      'Executed an end-to-end platform migration from an existing WordPress e-commerce store to a modern Shopify Theme 2.0 storefront. Developed a bespoke, mobile-optimized Liquid theme with custom collection filters while migrating legacy products, customer profiles, order histories, taxonomy structures, and blog posts with zero data loss.',
    challenge:
      'Migrating high-volume product catalogs, complex variant matrices, customer accounts, and historical orders from a self-hosted WooCommerce database to Shopify without data corruption or organic ranking loss.',
    outcome:
      'Built automated migration scripts, crafted a fast Shopify Theme 2.0 storefront in Liquid, and implemented a complete 301 redirection matrix preserving 100% organic SEO traffic.',
    metrics: [
      { value: '0%', label: 'Customer data loss or disruption' },
      { value: '100%', label: 'SEO rankings & organic traffic preserved' },
      { value: '< 200ms', label: 'Liquid rendering performance' },
    ],
    stack: ['Shopify Theme 2.0 (Liquid)', 'WooCommerce Migration', 'Data Mapping', 'JavaScript ES6+', 'SEO 301 Redirects'],
    image: '/projects/shopify-migration.png',
    tags: ['Shopify', 'WooCommerce', 'Data Migration', 'Liquid'],
  },
  {
    slug: 'stripe-quickbooks-sync',
    title: 'WooCommerce Stripe & QuickBooks Online Synchronization Engine',
    year: '2024',
    category: 'Plugins & APIs',
    role: 'Back-End PHP & API Integration Developer',
    summary:
      'Engineered an object-oriented PHP plugin for WordPress/WooCommerce that automates synchronization of online order transactions, Stripe payment events, and QuickBooks Online accounting records. Developed webhook receivers and Intuit API bridges to log sales receipts, extract Stripe processing fees, and map custom fields cleanly.',
    challenge:
      'Accounting teams spent dozens of hours manually reconciling gross customer charges against net Stripe deposit payouts, resulting in frequent bookkeeping discrepancies.',
    outcome:
      'Built a webhook-driven OAuth 2.0 sync workflow with token rotation, automatically mapping gross revenue, line-item taxes, and Stripe processor fees directly into Intuit ledger accounts.',
    metrics: [
      { value: '0%', label: 'Reconciliation error rate' },
      { value: '100%', label: 'Automated ledger entries' },
      { value: '< 300ms', label: 'API webhook processing speed' },
    ],
    stack: ['PHP (OOP)', 'QuickBooks Online API', 'Stripe Webhooks', 'WooCommerce', 'OAuth 2.0'],
    image: '/projects/stripe-quickbooks.png',
    tags: ['Fintech', 'QuickBooks API', 'Stripe', 'Accounting'],
  },
  {
    slug: 'trackabi-time-tracking-sync',
    title: 'Custom Freelance Platform & Trackabi Time-Tracking API Integration',
    year: '2023',
    category: 'Plugins & APIs',
    role: 'WordPress & PHP Integration Developer',
    summary:
      'Developed an object-oriented PHP plugin connecting a custom WordPress freelance marketplace with the Trackabi Time-Tracking API. Built automated background sync handlers to map client projects, user tasks, time-log entries, and billable hourly rates directly between the platform and Trackabi.',
    challenge:
      'Freelancers experienced billing disputes due to asynchronous time logs, while marketplace admins lacked visibility into active timer states across contracts.',
    outcome:
      'Implemented bi-directional event webhooks and background workers syncing active timer states and converting logged work intervals into automated hourly invoice milestones.',
    metrics: [
      { value: '100%', label: 'Automated time log reconciliation' },
      { value: 'Zero', label: 'Impact on marketplace frontend speed' },
      { value: '< 150ms', label: 'Rate-limited sync processing' },
    ],
    stack: ['PHP (OOP)', 'Trackabi REST API', 'WordPress Cron', 'Background Workers', 'Admin UI'],
    image: '/projects/trackabi-sync.png',
    tags: ['Trackabi API', 'Freelance Platform', 'Time Tracking', 'Automation'],
  },
  {
    slug: 'loggitry-legacy-php-remediation',
    title: 'Legacy PHP Platform Migration & System Remediation',
    year: '2023',
    category: 'Migrations & Systems',
    role: 'PHP Back-End Developer',
    summary:
      'Executed end-to-end migrations for legacy PHP web applications to modern PHP 8+ environments, resolving runtime errors, deprecation warnings, and database bottlenecks. Refactored legacy codebases, patched SQLi/XSS vulnerabilities, and added proactive error diagnostics to maintain high availability.',
    challenge:
      'Legacy platforms suffered from memory leaks, deprecated PHP 5/7 functions, and insecure query patterns, while developers lacked live SSH debugging access.',
    outcome:
      'Built an in-browser log streaming utility and refactored core modules to PHP 8+ with strict input sanitization and database indexing, cutting query response times by 40%.',
    metrics: [
      { value: '0%', label: 'Critical failure rate post-migration' },
      { value: '+40%', label: 'Query execution speed boost' },
      { value: '< 150ms', label: 'Modern PHP 8+ response times' },
    ],
    stack: ['PHP 8+', 'Security Hardening', 'MySQL Indexing', 'Log Streaming', 'Refactoring'],
    image: '/projects/legacy-php.png',
    tags: ['Dev Tools', 'PHP 8+', 'Security', 'Database Optimization'],
  },
  {
    slug: 'woocommerce-bulk-pricing-sync',
    title: 'Bulk WooCommerce Variant Pricing & Custom Meta Sync Engine',
    year: '2023',
    category: 'Plugins & APIs',
    role: 'Back-End WordPress & PHP Developer',
    summary:
      'Built a high-performance, object-oriented PHP plugin for WooCommerce to handle mass price updates across thousands of product SKUs and variations via CSV data feeds. Engineered CSV mapping logic for dynamic custom fields, updating simple, grouped, and variable product pricing and sale schedules without server timeouts.',
    challenge:
      'Updating regular prices, sale dates, and wholesale tier metadata across complex product variations routinely hit PHP execution timeouts and memory exhaustion.',
    outcome:
      'Created a stream reader with dry-run validation and batched $wpdb transactions, updating 50,000+ variation records in seconds without memory leaks.',
    metrics: [
      { value: '50k+', label: 'SKU variations processed per run' },
      { value: 'Seconds', label: 'Execution time down from hours' },
      { value: '< 100ms', label: 'Per-batch database transaction' },
    ],
    stack: ['WooCommerce Core', 'Batch $wpdb', 'PHP Streams', 'CSV Engine', 'MySQL Optimization'],
    image: '/projects/woocommerce-bulk-sync.png',
    tags: ['WooCommerce', 'High Performance', 'Batch Processing', 'MySQL'],
  },
  {
    slug: 'internal-job-board',
    title: 'Internal Job Board & Candidate Recruitment Management Engine',
    year: '2023',
    category: 'Plugins & APIs',
    role: 'Back-End WordPress & PHP Developer',
    summary:
      'Built a standalone, object-oriented PHP plugin providing a private recruitment and internship tracking portal for an enterprise firm. Engineered custom applicant tracking workflows, department-specific listings, secure resume upload pipelines, and role-restricted HR review dashboards without bloated third-party plugins.',
    challenge:
      'Generic job board plugins could not support internal recruitment workflows or securely isolate sensitive candidate resume files.',
    outcome:
      'Delivered a lightweight, secure custom plugin handling end-to-end applicant tracking with automated email notifications and role-restricted HR dashboards.',
    metrics: [
      { value: '150 KB', label: 'Plugin footprint' },
      { value: '100%', label: 'Secure private resume handling' },
      { value: '< 200ms', label: 'Dashboard query response' },
    ],
    stack: ['PHP (OOP)', 'Custom Post Types', 'Role-Based Access Control', 'AJAX', 'Secure File Uploads'],
    image: '/projects/internal-job-board.png',
    tags: ['PHP', 'Recruitment', 'Automation', 'RBAC'],
  },
  {
    slug: 'shopify-wellness-theme',
    title: 'Custom Shopify Wellness & Supplements Theme Architecture',
    year: '2023',
    category: 'Themes & Frontend',
    role: 'Shopify & Frontend Developer',
    summary:
      'Engineered a bespoke, high-converting Shopify storefront for a health, wellness, and travel supplements brand on Shopify Online Store 2.0 (OS 2.0). Built modular, reusable custom sections, configurable blocks, and optimized Liquid snippets for full Theme Editor control while keeping the codebase clean and upgrade-safe.',
    challenge:
      'The client needed a tailored Shopify storefront with subscription support that their marketing team could manage independently without breaking theme updates.',
    outcome:
      'Delivered a modular Shopify Theme 2.0 architecture with JSON templates and clean Liquid sections, reducing developer dependency by 80% for new product launches.',
    metrics: [
      { value: '100%', label: 'Theme upgrade compatibility' },
      { value: '80%', label: 'Reduced reliance on developers' },
      { value: '< 100ms', label: 'Native Liquid interaction delay' },
    ],
    stack: ['Shopify Liquid', 'Online Store 2.0', 'JSON Templates', 'JavaScript ES6+', 'HTML5 / CSS3'],
    image: '/projects/shopify-wellness.png',
    tags: ['Shopify', 'Liquid', 'Frontend', 'Performance'],
  },
  {
    slug: 'headless-woocommerce-react-native',
    title: 'Headless WooCommerce Mobile Engine & React Native Storefront',
    year: '2025',
    category: 'Headless & Mobile',
    role: 'Full-Stack & React Native Engineer',
    summary:
      'Built a decoupled mobile shopping experience powered by a Headless WordPress and WooCommerce backend and a cross-platform React Native application (iOS & Android). Connected mobile screens via REST APIs and GraphQL for real-time product browsing, cart updates, secure checkouts, and order tracking.',
    challenge:
      'Monolithic mobile web views created slow browsing and high checkout friction for returning mobile shoppers.',
    outcome:
      'Delivered a fast, app-native browsing and checkout experience synchronized directly with WooCommerce inventory, orders, and customer accounts via REST & GraphQL APIs.',
    metrics: [
      { value: '60fps', label: 'Smooth mobile micro-interactions' },
      { value: '100%', label: 'Decoupled omnichannel sync' },
      { value: '< 150ms', label: 'API endpoint response' },
    ],
    stack: ['React Native', 'Headless WordPress', 'WooCommerce', 'GraphQL & REST APIs', 'TypeScript'],
    image: '/projects/react-native-headless.png',
    tags: ['React Native', 'Headless WooCommerce', 'GraphQL', 'Mobile'],
  },
  {
    slug: 'headless-wordpress-acf',
    title: 'Headless WordPress & Structured Block API Engine',
    year: '2025',
    category: 'Headless & Mobile',
    role: 'WordPress & Headless API Engineer',
    summary:
      'Decoupled content architecture combining custom Gutenberg and ACF blocks with structured WordPress REST and GraphQL schemas designed to power modern React/Next.js web apps and React Native mobile clients.',
    challenge:
      'Content teams needed intuitive WordPress visual block authoring without losing clean, predictable JSON schemas for decoupled web and mobile consumers.',
    outcome:
      'Built modular Gutenberg and ACF blocks with strongly typed REST & GraphQL payload resolvers and CDN caching, delivering sub-200ms API responses across web and mobile.',
    metrics: [
      { value: '< 200ms', label: 'Cached REST & GraphQL API delivery' },
      { value: 'Gutenberg & ACF', label: 'Structured custom block schemas' },
      { value: 'Omnichannel', label: 'Single CMS powering web & mobile' },
    ],
    stack: ['Headless WordPress', 'Gutenberg & ACF', 'WordPress REST API', 'GraphQL', 'PHP 8+ (OOP)', 'TypeScript'],
    image: '/projects/headless-gutenberg.png',
    tags: ['Headless WordPress', 'REST API', 'Gutenberg', 'GraphQL'],
  },
  {
    slug: 'multi-gateway-payment-engine',
    title: 'Multi-Gateway Payment Engine (Stripe & PayPal)',
    year: '2024',
    category: 'Plugins & APIs',
    role: 'WordPress & Payment Integration Developer',
    summary:
      'Multi-gateway payment processing plugin integrating unified Stripe and PayPal checkout flows with automated webhooks, multi-currency support, and transactional triggers for WooCommerce stores.',
    challenge:
      'High checkout abandonment caused by redirected gateway pages, along with inconsistent webhook delivery leading to missing customer orders on network timeouts.',
    outcome:
      'Engineered an in-context checkout flow with secure tokenization and idempotent webhook handlers, delivering a 99.9% successful payment completion rate.',
    metrics: [
      { value: '99.9%', label: 'Payment processing success rate' },
      { value: '−85%', label: 'Payment dispute support inquiries' },
      { value: '< 300ms', label: 'Gateway tokenization response' },
    ],
    stack: ['PHP (OOP)', 'Stripe API', 'PayPal REST API', 'Webhooks', 'WooCommerce'],
    image: '/projects/multi-gateway-payments.png',
    tags: ['Payments', 'Stripe', 'PayPal', 'WooCommerce'],
  },
  {
    slug: 'memberpress-readylaunch-portal',
    title: 'MemberPress LMS & ReadyLaunch Portal',
    year: '2024',
    category: 'Themes & Frontend',
    role: 'Full-Stack WordPress Developer',
    summary:
      'High-conversion learning management system and membership portal built with MemberPress ReadyLaunch, tiered access rules, and automated recurring Stripe billing.',
    challenge:
      'Legacy course styling caused distraction and slow completion rates, while manual subscriber permission updates created high admin support overhead.',
    outcome:
      'Customized MemberPress ReadyLaunch classroom environments with automated Stripe subscription handling, video progression tracking, and auto-generated completion certificates.',
    metrics: [
      { value: '+35%', label: 'Course completion rate increase' },
      { value: '−45%', label: 'Billing churn & support volume' },
      { value: 'Tiered', label: 'Automated role-based access rules' },
    ],
    stack: ['WordPress Core', 'MemberPress', 'ReadyLaunch UI', 'Stripe Subscriptions', 'CSS3 / Tailwind'],
    image: '/projects/memberpress-lms.png',
    tags: ['MemberPress', 'LMS', 'Memberships', 'Stripe'],
  },
];
