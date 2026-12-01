import type { Faq } from '../types/portfolio';

export const faqs: Faq[] = [
  {
    question: 'What makes your custom WordPress plugin architecture different from typical setups?',
    answer:
      'I build plugins as modular, object-oriented PHP 8+ systems rather than tangled single-file hooks. Every query uses prepared statements and proper MySQL indexing, paired with caching and strict WordPress Coding Standards (WPCS/PHPCS). That keeps plugins secure against SQLi/XSS, update-safe across core releases, and fast under high traffic.',
  },
  {
    question: 'How do you approach custom Shopify theme development versus using third-party apps?',
    answer:
      'I prioritize clean, native Shopify Theme 2.0 Liquid code over heavy third-party apps that slow down storefronts and inflate monthly costs. I build features like subscription toggles, multi-currency experiences, dynamic variant selectors, and custom sections directly with Liquid, HTML5, CSS3, and modern JavaScript for fast, high-converting storefronts.',
  },
  {
    question: 'How do you prevent data loss or duplicate transactions in API integrations like Stripe and QuickBooks?',
    answer:
      'I implement idempotent webhook listeners, cryptographic signature verification, and background retry queues. Incoming events are validated and checked against logged transaction IDs so temporary downstream outages never drop orders or trigger duplicate charges or accounting entries.',
  },
  {
    question: 'Have you built commercial, ready-for-market WordPress products and plugins?',
    answer:
      'Yes. I have engineered commercial WordPress themes, OOP plugins, platform builders, freelance service & job marketplaces, and BuddyBoss community extensions built for global distribution (including CodeCanyon standards). Every product follows WPCS/PHPCS, clean OOP separation, and sub-250ms TTFB / 95+ Lighthouse targets.',
  },
  {
    question: 'Can you build cross-platform React Native mobile apps powered by Headless WordPress?',
    answer:
      'Yes. I pair Headless WordPress backends (custom REST APIs and GraphQL with secure token authentication) with production React Native apps for iOS and Android. Using AI-powered engineering workflows with Claude, Antigravity, and Cursor for rapid prototyping and boilerplate generation, I deliver unified web-to-mobile experiences cleanly and on schedule.',
  },
];
