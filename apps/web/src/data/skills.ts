import type { SkillArea } from '../types/portfolio';

export const skillAreas: SkillArea[] = [
  {
    id: 'wordpress-engineering',
    label: 'WordPress Core & Product Engineering',
    summary:
      'I build commercial WordPress themes, modular OOP PHP 8+ plugins, marketplaces, and platform builders following strict WordPress Coding Standards (WPCS/PHPCS) and security best practices.',
    tools: [
      {
        name: 'Commercial Products & OOP Plugins',
        description: 'PHP 8+ (OOP), Commercial Themes & Plugins, Marketplaces, Platform Builders & CodeCanyon Delivery',
      },
      {
        name: 'Gutenberg & ACF Development',
        description: 'Custom Gutenberg Blocks (React, TypeScript, ES6+, Tailwind CSS), ACF Dynamic Content & Custom Post Types',
      },
      {
        name: 'Headless REST & GraphQL APIs',
        description: 'Custom WordPress REST API Endpoints, GraphQL Integrations, JWT Auth & Headless CMS Architectures',
      },
      {
        name: 'Performance & Security Hardening',
        description: 'MySQL Indexing, Caching, CDNs, Sub-250ms TTFB, 95+ Lighthouse Scores, WPCS/PHPCS & SQLi/XSS Mitigation',
      },
    ],
  },
  {
    id: 'mobile-headless',
    label: 'React Native & Modern Frontend',
    summary:
      'I build production cross-platform iOS & Android mobile apps integrated with WordPress backends via secure REST APIs, alongside modern web interfaces in React, Next.js, and TypeScript.',
    tools: [
      {
        name: 'Cross-Platform Mobile Apps',
        description: 'React Native (iOS & Android), TypeScript, JavaScript (ES6+) & Unified Web-to-Mobile Workflows',
      },
      {
        name: 'WordPress-to-Mobile Sync',
        description: 'Secure REST APIs, GraphQL, Tokenized Authentication, Real-Time Feeds & Marketplace Messaging',
      },
      {
        name: 'Modern Web Frameworks',
        description: 'React, Next.js, Gutenberg, Tailwind CSS, Bootstrap, HTML5/CSS3 & Cross-Device Responsive UI',
      },
      {
        name: 'Search & Community Ecosystems',
        description: 'BuddyBoss Customization, Advanced AJAX Search & Filtration Systems & Dynamic Client Portals',
      },
    ],
  },
  {
    id: 'shopify-ecommerce',
    label: 'Shopify & E-Commerce Engineering',
    summary:
      'I engineer clean, conversion-focused Shopify Theme 2.0 storefronts and custom WooCommerce plugins without relying on heavy third-party app bloat.',
    tools: [
      {
        name: 'Shopify Theme 2.0 (Liquid)',
        description: 'Custom Liquid Themes, Modular Sections, Subscription Models, Multi-Currency Support & Store Migrations',
      },
      {
        name: 'WooCommerce Customizations',
        description: 'Workflow Automation Plugins (+30% Efficiency), Custom Order Management, Bulk Pricing & Dynamic Checkout Logic',
      },
      {
        name: 'Payment & Third-Party APIs',
        description: 'Stripe, PayPal, REST APIs, GraphQL, Accounting & Booking Bridges with Reliable Webhook Handling',
      },
      {
        name: 'SEO & Speed Optimization',
        description: 'Lightweight Tailwind CSS Refactoring, Technical SEO Optimization & Up to 40% Faster Page Loads',
      },
    ],
  },
  {
    id: 'devops-ai-workflows',
    label: 'AI-Powered Workflows & DevOps',
    summary:
      'I combine disciplined DevOps practices and Agile collaboration with AI-powered engineering tools to accelerate prototyping, boilerplate generation, and clean releases.',
    tools: [
      {
        name: 'AI-Powered Rapid Development',
        description: 'Claude, Antigravity & Cursor for Rapid Prototyping, Boilerplate Generation, Refactoring & Faster Delivery',
      },
      {
        name: 'DevOps & Engineering Tooling',
        description: 'Git, Docker, CI/CD Pipelines, Composer, Webpack, WP-CLI, PHPCS & Peer Code Reviews',
      },
      {
        name: 'Hosting & Cloud Platforms',
        description: 'AWS, WP Engine, Cloudways, CDN Optimization & Production Release Management',
      },
      {
        name: 'Agile Delivery & Leadership',
        description: 'Agile/Scrum, Jira, ClickUp, Asana, Technical Documentation, Stakeholder Alignment & Junior Mentoring',
      },
    ],
  },
];

export const alsoFluent = [
  'PHP 8+ (OOP)',
  'TypeScript',
  'React & Next.js',
  'React Native',
  'Gutenberg',
  'Shopify Theme 2.0',
  'WooCommerce',
  'Tailwind CSS',
  'WPCS / PHPCS',
  'Docker & CI/CD',
  'WP-CLI & Composer',
  'Claude · Antigravity · Cursor',
];
