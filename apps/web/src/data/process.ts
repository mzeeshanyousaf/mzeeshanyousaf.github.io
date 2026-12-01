import type { ProcessStep } from '../types/portfolio';

export const processSteps: ProcessStep[] = [
  {
    title: 'Architecture & Technical Discovery',
    duration: 'Week 1',
    description:
      'Translating business requirements into clear technical specifications with stakeholders. We map relational MySQL schemas, audit third-party API limits (Stripe, PayPal, accounting, and vertical APIs), define hook lifecycles, and set measurable speed targets.',
    deliverables: ['Technical Specification & API Contract', 'Database Schema & Data Flow Map', 'Milestone Roadmap & Risk Plan'],
  },
  {
    title: 'Rapid Prototyping & Integration Spikes',
    duration: 'Week 1–2',
    description:
      'De-risking complex requirements early using AI-powered engineering workflows (Claude, Antigravity, and Cursor) to rapidly scaffold boilerplate, test external webhooks, prototype Gutenberg/ACF blocks or Shopify Theme 2.0 sections, and validate query plans.',
    deliverables: ['Proof-of-Concept API & Webhook Spikes', 'Gutenberg / ACF / Liquid Prototypes', 'Security & Validation Checklist'],
  },
  {
    title: 'Core OOP Engineering & Product Build',
    duration: 'Week 2–5',
    description:
      'Building commercial WordPress themes and OOP PHP 8+ plugins, Shopify Liquid storefronts, or Headless WordPress + React Native mobile apps. All code follows WordPress Coding Standards (WPCS/PHPCS) and modular architecture, with Claude, Antigravity, and Cursor accelerating boilerplate and iteration.',
    deliverables: ['Modular WPCS-Compliant Codebase', 'Headless WordPress REST API & React Native Views', 'Staging Demos & Peer-Reviewed Git PRs'],
  },
  {
    title: 'Caching, Indexing & Security Hardening',
    duration: 'Week 5–6',
    description:
      'Stress-testing data layers and locking down attack surfaces. I optimize SQL queries and indexes, configure caching and CDNs, verify sanitization/escaping against SQL injection and XSS, and tune assets for sub-250ms TTFB and 95+ Lighthouse scores.',
    deliverables: ['SQL Indexing & Caching Optimization', '95+ Lighthouse Performance Audit', 'SQLi / XSS Security Hardening Pass'],
  },
  {
    title: 'Cross-Device QA, Webhook Testing & UAT',
    duration: 'Week 6–7',
    description:
      'End-to-end verification under real-world conditions. We test webhook retries and payment flows, validate responsive behavior across browsers and mobile viewports, and complete structured UAT with stakeholders.',
    deliverables: ['Cross-Browser & Mobile QA Matrix', 'Payment & API Failure Recovery Tests', 'Stakeholder UAT Sign-Off'],
  },
  {
    title: 'Clean Rollout, Documentation & Handover',
    duration: 'Week 7+',
    description:
      'Executing smooth deployments via Docker and CI/CD pipelines across AWS, WP Engine, or Cloudways—complete with SEO-safe 301 redirects for migrations, clear technical documentation, and client/team training for long-term maintainability.',
    deliverables: ['CI/CD Production Deployment', 'SEO & 301 Migration Verification', 'Technical Docs & Admin Training'],
  },
];
