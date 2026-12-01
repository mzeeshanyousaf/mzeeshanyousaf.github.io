import type { Award, Education, Experience } from '../types/portfolio';

export const experience: Experience[] = [
  {
    period: 'May 2025 — Dec 2026',
    role: 'SE – WordPress Engineer',
    company: 'Amentotech',
    location: 'Lahore, Punjab, Pakistan · On-site',
    current: false,
    summary:
      'Architected, developed, and maintained commercial WordPress software products, scalable web platforms, and companion React Native mobile apps—leveraging AI-powered engineering workflows with Claude, Antigravity, and Cursor for rapid development and boilerplate acceleration.',
    achievements: [
      { value: 'Sub-250ms', label: 'Core & REST API TTFB via caching, CDNs & SQL query indexing' },
      { value: '95+', label: 'Lighthouse performance scores across high-traffic commercial platforms' },
    ],
    responsibilities: [
      'Product & Marketplace Architecture: Engineered commercial WordPress themes, OOP PHP 8+ plugins, modular platform builders, and freelance service & job marketplaces powered by custom REST APIs and headless CMS architectures.',
      'Cross-Platform Mobile Engineering: Built production-ready React Native mobile applications (iOS & Android) integrated seamlessly with WordPress backends via secure REST APIs for unified web-to-mobile experiences.',
      'Full-Stack & Gutenberg Development: Developed reactive interfaces and custom Gutenberg blocks using React, TypeScript, modern JavaScript (ES6+), PHP 8+, and Tailwind CSS.',
      'Performance & Security Hardening: Optimized high-traffic platforms, MySQL queries, and APIs for sub-250ms TTFB and 95+ Lighthouse scores through caching, CDNs, indexing, and security hardening.',
      'Engineering Standards & DevOps: Enforced WordPress Coding Standards (WPCS/PHPCS), modular OOP design, CI/CD pipelines, Docker, and peer code reviews to keep codebases clean and maintainable.',
      'AI-Powered Engineering & Delivery: Translated business requirements into technical specs with stakeholders and used AI-powered development workflows (Claude, Antigravity, and Cursor) for rapid prototyping, boilerplate generation, and on-time releases.',
    ],
    stack: [
      'PHP 8+ (OOP)',
      'WordPress (WPCS/PHPCS)',
      'React Native',
      'React & TypeScript',
      'Gutenberg',
      'Next.js',
      'Tailwind CSS',
      'REST APIs & GraphQL',
      'Docker & CI/CD',
      'Claude / Antigravity / Cursor',
    ],
  },
  {
    period: 'Apr 2024 — May 2025',
    role: 'Full-Stack Developer | PHP | WordPress | Shopify',
    company: 'Webbuggs',
    location: 'Lahore, Punjab, Pakistan · On-site',
    summary:
      'Maintained and customized Shopify, WordPress, and WooCommerce platforms for global clients—building custom themes, e-commerce automations, payment gateway integrations, and community platforms.',
    achievements: [
      { value: '−40%', label: 'Page load time reduction through performance tuning & asset optimization' },
      { value: '+30%', label: 'Workflow efficiency gain via custom WooCommerce automation plugins' },
    ],
    responsibilities: [
      'Shopify Theme 2.0 Development: Led store builds with subscription models and multi-currency support using Liquid, HTML5, CSS3, and JavaScript for clean, responsive storefronts.',
      'WooCommerce Enhancements & Integrations: Built custom WooCommerce plugins to automate workflows (+30% efficiency) and integrated payment gateways (Stripe, PayPal) and third-party REST/GraphQL APIs.',
      'BuddyBoss & Advanced Search Systems: Customized BuddyBoss plugins for a sports community platform and engineered custom search and filtration systems for WordPress.',
      'Tailwind CSS & Performance Tuning: Converted legacy templates to Tailwind CSS for lightweight responsive designs and improved site performance, reducing page load times by up to 40%.',
      'Security, Agile Delivery & Training: Hardened sites against SQL injection and XSS vulnerabilities, collaborated in Agile workflows (Git, Jira, ClickUp, Asana), and trained clients on administration and maintenance.',
    ],
    stack: [
      'PHP',
      'Shopify Theme 2.0 (Liquid)',
      'WordPress & WooCommerce',
      'BuddyBoss',
      'JavaScript',
      'Tailwind CSS',
      'REST APIs & GraphQL',
      'Stripe & PayPal',
    ],
  },
  {
    period: 'Jan 2023 — Apr 2024',
    role: 'Full Stack Developer',
    company: 'Webbuggs',
    location: 'Lahore, Punjab, Pakistan · On-site',
    summary:
      'Delivered responsive front-end designs, dynamic ACF-driven WordPress architectures, and custom PHP/WooCommerce back-end workflows with strong SEO and performance gains.',
    achievements: [
      { value: '−40%', label: 'Page load time reduction via SEO optimization & lightweight theme refactoring' },
      { value: 'Nov 2023', label: 'Employee of the Month recognized for technical excellence & collaboration' },
    ],
    responsibilities: [
      'Responsive Front-End & Theme Customization: Built responsive, user-focused websites using Elementor, Divi, WPBakery, JavaScript, jQuery, and custom WordPress themes.',
      'ACF Search & Dynamic Content: Designed custom filtering and search systems using Advanced Custom Fields (ACF), Custom Post Types, and third-party API integrations.',
      'Custom PHP & WooCommerce Solutions: Built tailored WordPress plugins and back-end PHP solutions to support custom WooCommerce workflows.',
      'Tailwind Refactoring & SEO Performance: Converted older themes into lightweight, performance-optimized Tailwind CSS layouts and implemented SEO best practices, cutting page load times by 40%.',
      'Agile Team Collaboration: Delivered projects smoothly across cross-functional teams using Git, Jira, ClickUp, and Asana.',
    ],
    stack: [
      'PHP',
      'WordPress & WooCommerce',
      'ACF & CPTs',
      'Tailwind CSS',
      'JavaScript & jQuery',
      'Elementor / Divi / WPBakery',
      'Git & Jira',
    ],
  },
  {
    period: 'Oct 2022 — Oct 2023',
    role: 'Back-End WordPress Developer | PHP',
    company: 'Webbuggs',
    location: 'Lahore, Punjab, Pakistan · On-site',
    summary:
      'Specialized in back-end WordPress engineering focused on secure object-oriented PHP plugins, WooCommerce payment and order systems, API integrations, and database performance.',
    achievements: [
      { value: '−40%', label: 'Server response & page load times via caching and database indexing' },
      { value: 'Hardened', label: 'OOP PHP backends mitigating SQL injection & XSS vulnerabilities' },
    ],
    responsibilities: [
      'Custom Plugin & WooCommerce Back-End: Built custom WordPress plugins, custom post types, and tailored WooCommerce payment gateway and order management systems.',
      'Secure OOP PHP Architecture: Automated back-end workflows using object-oriented PHP while addressing security vulnerabilities including SQL injection and XSS attacks.',
      'API Integrations: Integrated REST APIs and GraphQL endpoints to extend WordPress core and client-specific workflows.',
      'Performance & Database Indexing: Optimized server response times and reduced page load times by 40% through caching strategies and MySQL database indexing.',
    ],
    stack: [
      'PHP (OOP)',
      'MySQL',
      'WordPress Custom Plugins',
      'WooCommerce',
      'REST APIs & GraphQL',
      'Security Hardening',
      'Git & ClickUp',
    ],
  },
];

export const educationList: Education[] = [
  {
    degree: 'Master of Science in Computer Science (MSCS)',
    school: 'The Islamia University of Bahawalpur',
    period: '2020 — 2022',
    grade: 'CGPA 3.56 / 4.00',
    location: 'Bahawalpur, Pakistan',
    focus: 'Advanced Database Architectures, Deep Learning, and Distributed Software Engineering',
    honors: [
      {
        title: 'Outstanding Presentation Award (06/2022)',
        date: '06/2022',
        description: 'Recognized for applied deep learning and computer vision research at IUB.',
      },
    ],
  },
  {
    degree: 'Bachelor of Science in Computer Science (BSCS)',
    school: 'The Islamia University of Bahawalpur',
    period: '2018 — 2020',
    location: 'Bahawalpur, Pakistan',
  },
];

export const education = educationList[0];

export const awardsList: Award[] = [
  {
    title: 'Employee of the Month (November 2023)',
    organization: 'Webbuggs',
    date: '11/2023',
    description:
      'Recognized for outstanding dedication and contributions to company growth—reflecting technical excellence, consistent performance, and collaboration within a high-paced development team.',
  },
  {
    title: 'Outstanding Poster Presentation Award',
    organization: 'The Islamia University of Bahawalpur (IUB)',
    date: '06/2022',
    description:
      'Recognized for pioneering research presentation on "Age and Gender Recognition" utilizing computer vision deep learning models.',
  },
  {
    title: 'Professional Freelancing & Business Management',
    organization: 'DigiSkills.pk',
    date: '11/2019',
    description: 'Certified in agile digital project delivery, global client management, and commercial freelancing.',
    credentialId: '6EYHTCDPQ',
  },
  {
    title: 'Computer Hardware & Network Professional',
    organization: 'Punjab Vocational Training Council (PVTC)',
    date: '01/2018',
    description: 'Professional hardware diagnostics, system administration, and network engineering certification.',
    credentialId: 'BNR-01-ET13-006-18-26',
  },
];
