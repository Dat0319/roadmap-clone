"use client"

import { ArrowLeft, Circle, Clock, Users, Star, BookOpen, Code, Zap, Target } from "lucide-react"
import Link from "next/link"
import { Button } from "@/components/ui/button"
import { Badge } from "@/components/ui/badge"
import { useLanguage } from "@/contexts/language-context"

interface RoadmapDetailProps {
  slug: string
}

export function RoadmapDetail({ slug }: RoadmapDetailProps) {
  const { t } = useLanguage()

  const roadmapData: Record<string, any> = {
    frontend: {
      title: "Frontend Developer",
      description: "Step by step guide to becoming a modern frontend developer in 2024",
      icon: "🎨",
      difficulty: "Beginner to Advanced",
      duration: "6-12 months",
      learners: "2.5M+",
      rating: 4.8,
      prerequisites: ["Basic computer skills", "Understanding of how websites work"],
      sections: [
        {
          title: "🌐 Internet & Web Fundamentals",
          description: "Understanding how the web works",
          duration: "2-3 weeks",
          topics: [
            {
              name: "How does the internet work?",
              description: "Learn about DNS, HTTP/HTTPS, browsers, and web servers",
              resources: ["MDN Web Docs", "Internet Fundamentals Course"],
              isCompleted: false,
            },
            {
              name: "What is HTTP?",
              description: "Understanding HTTP methods, status codes, and headers",
              resources: ["HTTP Guide", "REST API Tutorial"],
              isCompleted: false,
            },
            {
              name: "Browsers and how they work",
              description: "Browser engines, rendering process, and developer tools",
              resources: ["Browser Internals", "DevTools Mastery"],
              isCompleted: false,
            },
            {
              name: "DNS and how it works",
              description: "Domain Name System, DNS records, and resolution process",
              resources: ["DNS Explained", "Cloudflare Learning"],
              isCompleted: false,
            },
            {
              name: "What is Domain Name?",
              description: "Domain registration, TLDs, and domain management",
              resources: ["Domain Guide", "ICANN Resources"],
              isCompleted: false,
            },
            {
              name: "What is hosting?",
              description: "Web hosting types, CDNs, and deployment strategies",
              resources: ["Hosting Guide", "Vercel Docs", "Netlify Docs"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📝 HTML - HyperText Markup Language",
          description: "The foundation of web development",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Learn the basics",
              description: "HTML syntax, elements, attributes, and document structure",
              resources: ["HTML5 Tutorial", "freeCodeCamp HTML", "MDN HTML Guide"],
              isCompleted: false,
            },
            {
              name: "Writing Semantic HTML",
              description: "Semantic elements, accessibility, and best practices",
              resources: ["Semantic HTML Guide", "A11y Project", "ARIA Handbook"],
              isCompleted: false,
            },
            {
              name: "Forms and Validations",
              description: "Form elements, input types, validation, and user experience",
              resources: ["HTML Forms Guide", "Form Validation Tutorial"],
              isCompleted: false,
            },
            {
              name: "Conventions and Best Practices",
              description: "Code organization, naming conventions, and maintainability",
              resources: ["HTML Best Practices", "Code Style Guide"],
              isCompleted: false,
            },
            {
              name: "Accessibility",
              description: "WCAG guidelines, screen readers, and inclusive design",
              resources: ["Web Accessibility Guide", "WAVE Tool", "axe DevTools"],
              isCompleted: false,
            },
            {
              name: "SEO Basics",
              description: "Meta tags, structured data, and search engine optimization",
              resources: ["SEO Starter Guide", "Schema.org", "Google Search Console"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🎨 CSS - Cascading Style Sheets",
          description: "Styling and layout for beautiful web interfaces",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Learn the basics",
              description: "CSS syntax, selectors, properties, and the cascade",
              resources: ["CSS Tutorial", "CSS-Tricks", "MDN CSS Guide"],
              isCompleted: false,
            },
            {
              name: "Making Layouts",
              description: "Box model, positioning, floats, and layout techniques",
              resources: ["CSS Layout Guide", "Every Layout", "Layout Land"],
              isCompleted: false,
            },
            {
              name: "Responsive Design",
              description: "Media queries, mobile-first design, and fluid layouts",
              resources: ["Responsive Web Design", "Mobile First", "Viewport Guide"],
              isCompleted: false,
            },
            {
              name: "CSS Grid",
              description: "Two-dimensional layout system for complex designs",
              resources: ["CSS Grid Guide", "Grid by Example", "CSS Grid Garden"],
              isCompleted: false,
            },
            {
              name: "Flexbox",
              description: "One-dimensional layout for flexible component design",
              resources: ["Flexbox Guide", "Flexbox Froggy", "Flex Cheatsheet"],
              isCompleted: false,
            },
            {
              name: "CSS Preprocessors",
              description: "Sass, Less, and modern CSS features",
              resources: ["Sass Guide", "PostCSS", "CSS Variables"],
              isCompleted: false,
            },
            {
              name: "CSS Frameworks",
              description: "Bootstrap, Tailwind CSS, and utility-first CSS",
              resources: ["Tailwind CSS", "Bootstrap", "Bulma"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "⚡ JavaScript - Programming Language of the Web",
          description: "Dynamic behavior and interactivity",
          duration: "8-12 weeks",
          topics: [
            {
              name: "Syntax and Basic Constructs",
              description: "Variables, data types, operators, and control structures",
              resources: ["JavaScript.info", "Eloquent JavaScript", "MDN JavaScript"],
              isCompleted: false,
            },
            {
              name: "Learn DOM Manipulation",
              description: "Selecting elements, event handling, and dynamic content",
              resources: ["DOM Manipulation Guide", "JavaScript30", "DOM Events"],
              isCompleted: false,
            },
            {
              name: "Learn Fetch API / Ajax",
              description: "Asynchronous requests, promises, and API integration",
              resources: ["Fetch API Guide", "Async JavaScript", "Promise Tutorial"],
              isCompleted: false,
            },
            {
              name: "ES6+ and modular JavaScript",
              description: "Modern JavaScript features and module systems",
              resources: ["ES6 Features", "JavaScript Modules", "Babel Guide"],
              isCompleted: false,
            },
            {
              name: "Understand the concepts",
              description: "Closures, hoisting, scope, prototypes, and this keyword",
              resources: ["You Don't Know JS", "JavaScript Concepts", "Scope Guide"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🛠️ Version Control Systems",
          description: "Track changes and collaborate effectively",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Basic Usage of Git",
              description: "Git commands, branching, merging, and workflow",
              resources: ["Git Handbook", "Learn Git Branching", "Atlassian Git"],
              isCompleted: false,
            },
            {
              name: "Repo hosting services",
              description: "GitHub, GitLab, Bitbucket, and collaboration features",
              resources: ["GitHub Guide", "GitLab Docs", "Git Workflow"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📦 Package Managers",
          description: "Managing dependencies and project setup",
          duration: "1-2 weeks",
          topics: [
            {
              name: "npm",
              description: "Node Package Manager, scripts, and dependency management",
              resources: ["npm Guide", "package.json Guide"],
              isCompleted: false,
            },
            {
              name: "yarn",
              description: "Alternative package manager with improved performance",
              resources: ["Yarn Documentation", "Yarn vs npm"],
              isCompleted: false,
            },
            {
              name: "pnpm",
              description: "Fast, disk space efficient package manager",
              resources: ["pnpm Guide", "Package Manager Comparison"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏗️ Build Tools",
          description: "Automate development workflow",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Task Runners",
              description: "npm scripts, Gulp, and automation tools",
              resources: ["npm Scripts Guide", "Gulp Tutorial"],
              isCompleted: false,
            },
            {
              name: "Module Bundlers",
              description: "Webpack, Rollup, Parcel, and Vite",
              resources: ["Webpack Guide", "Vite Guide", "Rollup Tutorial"],
              isCompleted: false,
            },
            {
              name: "Linters and Formatters",
              description: "ESLint, Prettier, and code quality tools",
              resources: ["ESLint Guide", "Prettier Setup", "Code Quality"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "⚛️ Pick a Framework",
          description: "Choose a modern frontend framework",
          duration: "8-12 weeks",
          topics: [
            {
              name: "React",
              description: "Component-based library for building user interfaces",
              resources: ["React Docs", "React Tutorial", "React Patterns"],
              isCompleted: false,
            },
            {
              name: "Vue.js",
              description: "Progressive framework for building UIs",
              resources: ["Vue Guide", "Vue Mastery", "Vue Ecosystem"],
              isCompleted: false,
            },
            {
              name: "Angular",
              description: "Platform for building mobile and desktop web applications",
              resources: ["Angular Guide", "Angular University", "Angular CLI"],
              isCompleted: false,
            },
            {
              name: "Svelte",
              description: "Compile-time framework for building web applications",
              resources: ["Svelte Tutorial", "SvelteKit", "Svelte Society"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🎯 Modern CSS",
          description: "Advanced styling techniques",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Styled Components",
              description: "CSS-in-JS library for styling React components",
              resources: ["Styled Components", "Emotion", "CSS-in-JS Guide"],
              isCompleted: false,
            },
            {
              name: "CSS Modules",
              description: "Locally scoped CSS for component-based development",
              resources: ["CSS Modules Guide", "PostCSS", "CSS Architecture"],
              isCompleted: false,
            },
            {
              name: "Styled System",
              description: "Design system utilities for consistent styling",
              resources: ["Styled System", "Theme UI", "Design Tokens"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🧪 Testing your Apps",
          description: "Ensure code quality and reliability",
          duration: "4-5 weeks",
          topics: [
            {
              name: "Jest",
              description: "JavaScript testing framework with built-in assertions",
              resources: ["Jest Documentation", "Testing JavaScript", "Jest Patterns"],
              isCompleted: false,
            },
            {
              name: "React Testing Library",
              description: "Testing utilities for React components",
              resources: ["Testing Library", "React Testing", "Testing Best Practices"],
              isCompleted: false,
            },
            {
              name: "Cypress",
              description: "End-to-end testing framework for web applications",
              resources: ["Cypress Guide", "E2E Testing", "Cypress Patterns"],
              isCompleted: false,
            },
            {
              name: "Playwright",
              description: "Cross-browser automation and testing framework",
              resources: ["Playwright Docs", "Browser Testing", "Automation Guide"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏛️ Type Checkers",
          description: "Add static type checking to JavaScript",
          duration: "3-4 weeks",
          topics: [
            {
              name: "TypeScript",
              description: "Typed superset of JavaScript that compiles to plain JavaScript",
              resources: ["TypeScript Handbook", "TypeScript Deep Dive", "TS Config"],
              isCompleted: false,
            },
            {
              name: "Flow",
              description: "Static type checker for JavaScript by Facebook",
              resources: ["Flow Documentation", "Flow vs TypeScript"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🚀 Progressive Web Apps",
          description: "Build app-like experiences on the web",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Storage",
              description: "Local Storage, Session Storage, IndexedDB",
              resources: ["Web Storage API", "IndexedDB Guide", "Storage Options"],
              isCompleted: false,
            },
            {
              name: "Web Sockets",
              description: "Real-time communication between client and server",
              resources: ["WebSocket API", "Socket.io", "Real-time Apps"],
              isCompleted: false,
            },
            {
              name: "Service Workers",
              description: "Background scripts for offline functionality and caching",
              resources: ["Service Worker Guide", "PWA Guide", "Workbox"],
              isCompleted: false,
            },
            {
              name: "Location",
              description: "Geolocation API and location-based features",
              resources: ["Geolocation API", "Maps Integration"],
              isCompleted: false,
            },
            {
              name: "Notifications",
              description: "Push notifications and user engagement",
              resources: ["Notification API", "Push Notifications", "Web Push"],
              isCompleted: false,
            },
            {
              name: "Device Orientation",
              description: "Device sensors and orientation detection",
              resources: ["Device Orientation API", "Sensor APIs"],
              isCompleted: false,
            },
            {
              name: "Payments",
              description: "Payment Request API and web payments",
              resources: ["Payment Request API", "Web Payments"],
              isCompleted: false,
            },
            {
              name: "Credentials",
              description: "Credential Management API and authentication",
              resources: ["Credential Management", "WebAuthn"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏗️ Build Tools",
          description: "Advanced build and deployment tools",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Linters and Formatters",
              description: "Code quality and consistency tools",
              resources: ["ESLint Advanced", "Prettier Config", "Husky"],
              isCompleted: false,
            },
            {
              name: "Module Bundlers",
              description: "Advanced bundling and optimization",
              resources: ["Webpack Advanced", "Rollup Config", "Bundle Analysis"],
              isCompleted: false,
            },
            {
              name: "Task Runners",
              description: "Automation and workflow optimization",
              resources: ["Advanced npm Scripts", "GitHub Actions"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🌐 Pick a Framework",
          description: "Master your chosen framework",
          duration: "Ongoing",
          topics: [
            {
              name: "React.js",
              description: "Advanced React patterns and ecosystem",
              resources: ["Advanced React", "React Patterns", "React Performance"],
              isCompleted: false,
            },
            {
              name: "Angular",
              description: "Enterprise Angular development",
              resources: ["Angular Advanced", "NgRx", "Angular Universal"],
              isCompleted: false,
            },
            {
              name: "Vue.js",
              description: "Vue ecosystem and advanced features",
              resources: ["Vue Advanced", "Vuex", "Nuxt.js"],
              isCompleted: false,
            },
            {
              name: "Svelte",
              description: "Svelte and SvelteKit mastery",
              resources: ["Svelte Advanced", "SvelteKit Guide", "Svelte Stores"],
              isCompleted: false,
            },
          ],
        },
      ],
      projects: [
        {
          title: "Personal Portfolio Website",
          description: "Build a responsive portfolio showcasing your projects",
          difficulty: "Beginner",
          technologies: ["HTML", "CSS", "JavaScript"],
        },
        {
          title: "Todo List Application",
          description: "Create a full-featured todo app with local storage",
          difficulty: "Beginner",
          technologies: ["HTML", "CSS", "JavaScript", "Local Storage"],
        },
        {
          title: "Weather Dashboard",
          description: "Build a weather app using external APIs",
          difficulty: "Intermediate",
          technologies: ["React", "API Integration", "CSS"],
        },
        {
          title: "E-commerce Product Page",
          description: "Create a product page with cart functionality",
          difficulty: "Intermediate",
          technologies: ["React", "State Management", "CSS"],
        },
        {
          title: "Social Media Dashboard",
          description: "Build a dashboard with real-time data visualization",
          difficulty: "Advanced",
          technologies: ["React", "Charts", "WebSockets", "API"],
        },
      ],
    },
    backend: {
      title: "Backend Developer",
      description: "Complete guide to becoming a skilled backend developer in 2024",
      icon: "⚙️",
      difficulty: "Beginner to Advanced",
      duration: "8-15 months",
      learners: "1.8M+",
      rating: 4.7,
      prerequisites: ["Basic programming knowledge", "Understanding of databases", "Command line basics"],
      sections: [
        {
          title: "🌐 Internet Fundamentals",
          description: "Core concepts of how the internet works",
          duration: "2-3 weeks",
          topics: [
            {
              name: "How does the internet work?",
              description: "TCP/IP, OSI model, and network protocols",
              resources: ["Network Fundamentals", "TCP/IP Guide", "OSI Model"],
              isCompleted: false,
            },
            {
              name: "What is HTTP?",
              description: "HTTP methods, status codes, headers, and HTTPS",
              resources: ["HTTP Complete Guide", "REST API Design", "HTTP/2 & HTTP/3"],
              isCompleted: false,
            },
            {
              name: "What is Domain Name?",
              description: "DNS resolution, domain registration, and management",
              resources: ["DNS Deep Dive", "Domain Management"],
              isCompleted: false,
            },
            {
              name: "What is hosting?",
              description: "Server types, cloud hosting, and deployment strategies",
              resources: ["Hosting Guide", "Cloud Platforms", "Server Management"],
              isCompleted: false,
            },
            {
              name: "What is DNS?",
              description: "DNS records, resolution process, and configuration",
              resources: ["DNS Configuration", "DNS Security", "DNS Performance"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "💻 Programming Language",
          description: "Choose and master a backend programming language",
          duration: "8-12 weeks",
          topics: [
            {
              name: "JavaScript (Node.js)",
              description: "Server-side JavaScript with Node.js runtime",
              resources: ["Node.js Guide", "Express.js", "npm Ecosystem"],
              isCompleted: false,
            },
            {
              name: "Python",
              description: "Versatile language for web development and data science",
              resources: ["Python Guide", "Django", "Flask", "FastAPI"],
              isCompleted: false,
            },
            {
              name: "Java",
              description: "Enterprise-grade language with strong ecosystem",
              resources: ["Java Guide", "Spring Boot", "Maven", "Gradle"],
              isCompleted: false,
            },
            {
              name: "Go",
              description: "Modern language designed for scalable systems",
              resources: ["Go Tutorial", "Gin Framework", "Go Modules"],
              isCompleted: false,
            },
            {
              name: "Rust",
              description: "Systems programming language focused on safety and performance",
              resources: ["Rust Book", "Actix Web", "Tokio"],
              isCompleted: false,
            },
            {
              name: "C#",
              description: "Microsoft's versatile programming language",
              resources: ["C# Guide", ".NET Core", "ASP.NET"],
              isCompleted: false,
            },
            {
              name: "PHP",
              description: "Popular web development language",
              resources: ["PHP Guide", "Laravel", "Symfony", "Composer"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 Version Control Systems",
          description: "Track changes and collaborate on code",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Basic Usage of Git",
              description: "Git fundamentals, branching, and merging strategies",
              resources: ["Git Mastery", "Git Workflows", "Git Best Practices"],
              isCompleted: false,
            },
            {
              name: "Repo hosting services",
              description: "GitHub, GitLab, Bitbucket, and CI/CD integration",
              resources: ["GitHub Actions", "GitLab CI", "Repository Management"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🗄️ Databases",
          description: "Data storage and management systems",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Relational Databases",
              description: "SQL, PostgreSQL, MySQL, and database design",
              resources: ["SQL Tutorial", "PostgreSQL Guide", "Database Design"],
              isCompleted: false,
            },
            {
              name: "NoSQL databases",
              description: "MongoDB, Redis, Cassandra, and document stores",
              resources: ["MongoDB Guide", "Redis Tutorial", "NoSQL Patterns"],
              isCompleted: false,
            },
            {
              name: "ORMs",
              description: "Object-Relational Mapping tools and patterns",
              resources: ["ORM Guide", "Prisma", "TypeORM", "Sequelize"],
              isCompleted: false,
            },
            {
              name: "ACID",
              description: "Database transactions and consistency principles",
              resources: ["ACID Properties", "Transaction Management"],
              isCompleted: false,
            },
            {
              name: "Transactions",
              description: "Database transaction management and isolation levels",
              resources: ["Transaction Guide", "Isolation Levels", "Concurrency"],
              isCompleted: false,
            },
            {
              name: "N+1 Problem",
              description: "Query optimization and performance issues",
              resources: ["N+1 Problem", "Query Optimization", "Database Performance"],
              isCompleted: false,
            },
            {
              name: "Database Normalization",
              description: "Data organization and schema design principles",
              resources: ["Normalization Guide", "Schema Design", "Data Modeling"],
              isCompleted: false,
            },
            {
              name: "Indexes",
              description: "Database indexing strategies and performance optimization",
              resources: ["Index Guide", "Query Performance", "Database Tuning"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔌 APIs",
          description: "Application Programming Interfaces design and implementation",
          duration: "4-6 weeks",
          topics: [
            {
              name: "REST",
              description: "RESTful API design principles and best practices",
              resources: ["REST API Guide", "API Design", "HTTP Methods"],
              isCompleted: false,
            },
            {
              name: "JSON APIs",
              description: "JSON data format and API specifications",
              resources: ["JSON API Spec", "API Documentation", "Postman"],
              isCompleted: false,
            },
            {
              name: "SOAP",
              description: "Simple Object Access Protocol for enterprise systems",
              resources: ["SOAP Guide", "WSDL", "Enterprise Integration"],
              isCompleted: false,
            },
            {
              name: "gRPC",
              description: "High-performance RPC framework by Google",
              resources: ["gRPC Guide", "Protocol Buffers", "Microservices"],
              isCompleted: false,
            },
            {
              name: "GraphQL",
              description: "Query language and runtime for APIs",
              resources: ["GraphQL Guide", "Apollo Server", "Schema Design"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔐 Authentication",
          description: "User authentication and authorization systems",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Cookie Based Auth",
              description: "Traditional session-based authentication",
              resources: ["Cookie Auth Guide", "Session Management", "Security"],
              isCompleted: false,
            },
            {
              name: "OAuth",
              description: "Open standard for access delegation",
              resources: ["OAuth 2.0 Guide", "OAuth Flows", "Third-party Auth"],
              isCompleted: false,
            },
            {
              name: "Basic Authentication",
              description: "Simple username/password authentication",
              resources: ["Basic Auth", "HTTP Authentication", "Security Headers"],
              isCompleted: false,
            },
            {
              name: "Token Authentication",
              description: "JWT and token-based authentication systems",
              resources: ["JWT Guide", "Token Security", "Refresh Tokens"],
              isCompleted: false,
            },
            {
              name: "JWT",
              description: "JSON Web Tokens for stateless authentication",
              resources: ["JWT Deep Dive", "Token Validation", "JWT Security"],
              isCompleted: false,
            },
            {
              name: "OpenID Connect",
              description: "Identity layer on top of OAuth 2.0",
              resources: ["OpenID Connect", "Identity Providers", "SSO"],
              isCompleted: false,
            },
            {
              name: "SAML",
              description: "Security Assertion Markup Language for enterprise SSO",
              resources: ["SAML Guide", "Enterprise SSO", "Identity Federation"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📊 Caching",
          description: "Performance optimization through caching strategies",
          duration: "2-3 weeks",
          topics: [
            {
              name: "CDN",
              description: "Content Delivery Networks for global performance",
              resources: ["CDN Guide", "CloudFlare", "AWS CloudFront"],
              isCompleted: false,
            },
            {
              name: "Server Side",
              description: "Application-level caching strategies",
              resources: ["Server Caching", "Memory Caching", "Cache Patterns"],
              isCompleted: false,
            },
            {
              name: "Database",
              description: "Database query caching and optimization",
              resources: ["DB Caching", "Query Cache", "Redis Caching"],
              isCompleted: false,
            },
            {
              name: "Application Level",
              description: "In-memory caching and application optimization",
              resources: ["App Caching", "Cache Strategies", "Performance"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔒 Web Security Knowledge",
          description: "Essential security practices for web applications",
          duration: "4-5 weeks",
          topics: [
            {
              name: "MD5 and why not to use it",
              description: "Understanding cryptographic hash functions and their vulnerabilities",
              resources: ["Hash Functions", "Cryptography Basics", "Security Hashing"],
              isCompleted: false,
            },
            {
              name: "SHA Family",
              description: "Secure Hash Algorithm family and applications",
              resources: ["SHA Guide", "Cryptographic Hashing", "Digital Signatures"],
              isCompleted: false,
            },
            {
              name: "scrypt",
              description: "Password-based key derivation function",
              resources: ["scrypt Guide", "Password Security", "Key Derivation"],
              isCompleted: false,
            },
            {
              name: "bcrypt",
              description: "Adaptive hash function for password hashing",
              resources: ["bcrypt Guide", "Password Hashing", "Salt and Hash"],
              isCompleted: false,
            },
            {
              name: "HTTPS",
              description: "HTTP over TLS/SSL for secure communication",
              resources: ["HTTPS Guide", "TLS/SSL", "Certificate Management"],
              isCompleted: false,
            },
            {
              name: "OWASP Security Risks",
              description: "Top 10 web application security risks",
              resources: ["OWASP Top 10", "Security Testing", "Vulnerability Assessment"],
              isCompleted: false,
            },
            {
              name: "CORS",
              description: "Cross-Origin Resource Sharing policies",
              resources: ["CORS Guide", "Same-Origin Policy", "Security Headers"],
              isCompleted: false,
            },
            {
              name: "SSL/TLS",
              description: "Secure communication protocols",
              resources: ["TLS Guide", "Certificate Authority", "PKI"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🧪 Testing",
          description: "Ensure code quality through comprehensive testing",
          duration: "4-5 weeks",
          topics: [
            {
              name: "Integration Testing",
              description: "Testing component interactions and system integration",
              resources: ["Integration Testing", "Test Strategies", "API Testing"],
              isCompleted: false,
            },
            {
              name: "Unit Testing",
              description: "Testing individual components and functions",
              resources: ["Unit Testing", "Test-Driven Development", "Mocking"],
              isCompleted: false,
            },
            {
              name: "Functional Testing",
              description: "Testing application functionality and user scenarios",
              resources: ["Functional Testing", "End-to-End Testing", "User Acceptance"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏗️ Software Design and Architecture",
          description: "Design patterns and architectural principles",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Monolithic Apps",
              description: "Single-tier application architecture",
              resources: ["Monolith Architecture", "Modular Monoliths", "Architecture Patterns"],
              isCompleted: false,
            },
            {
              name: "Microservices",
              description: "Distributed system architecture with independent services",
              resources: ["Microservices Guide", "Service Mesh", "Distributed Systems"],
              isCompleted: false,
            },
            {
              name: "SOA",
              description: "Service-Oriented Architecture principles",
              resources: ["SOA Guide", "Enterprise Architecture", "Service Design"],
              isCompleted: false,
            },
            {
              name: "SOLID",
              description: "Five principles of object-oriented design",
              resources: ["SOLID Principles", "Clean Code", "Design Patterns"],
              isCompleted: false,
            },
            {
              name: "KISS",
              description: "Keep It Simple, Stupid principle",
              resources: ["KISS Principle", "Simple Design", "Code Simplicity"],
              isCompleted: false,
            },
            {
              name: "YAGNI",
              description: "You Aren't Gonna Need It principle",
              resources: ["YAGNI Principle", "Agile Development", "Lean Programming"],
              isCompleted: false,
            },
            {
              name: "DRY",
              description: "Don't Repeat Yourself principle",
              resources: ["DRY Principle", "Code Reusability", "Refactoring"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📨 Message Brokers",
          description: "Asynchronous communication between services",
          duration: "3-4 weeks",
          topics: [
            {
              name: "RabbitMQ",
              description: "Message broker for reliable message delivery",
              resources: ["RabbitMQ Guide", "AMQP Protocol", "Message Patterns"],
              isCompleted: false,
            },
            {
              name: "Apache Kafka",
              description: "Distributed streaming platform for high-throughput data",
              resources: ["Kafka Guide", "Stream Processing", "Event Sourcing"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔍 Search Engines",
          description: "Full-text search and data indexing",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Elasticsearch",
              description: "Distributed search and analytics engine",
              resources: ["Elasticsearch Guide", "Search Optimization", "ELK Stack"],
              isCompleted: false,
            },
            {
              name: "Solr",
              description: "Enterprise search platform built on Apache Lucene",
              resources: ["Solr Guide", "Search Configuration", "Indexing Strategies"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🐳 Containerization vs Virtualization",
          description: "Modern deployment and infrastructure management",
          duration: "4-5 weeks",
          topics: [
            {
              name: "Docker",
              description: "Containerization platform for application deployment",
              resources: ["Docker Guide", "Container Best Practices", "Dockerfile"],
              isCompleted: false,
            },
            {
              name: "rkt",
              description: "Pod-native container engine for Linux",
              resources: ["rkt Guide", "Container Runtimes", "Pod Specification"],
              isCompleted: false,
            },
            {
              name: "LXC",
              description: "Linux Containers for OS-level virtualization",
              resources: ["LXC Guide", "System Containers", "Container Security"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📊 GraphQL",
          description: "Modern API query language and runtime",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Apollo",
              description: "GraphQL implementation with powerful tooling",
              resources: ["Apollo Server", "GraphQL Schema", "Resolvers"],
              isCompleted: false,
            },
            {
              name: "Relay Modern",
              description: "JavaScript framework for building data-driven React applications",
              resources: ["Relay Guide", "GraphQL Client", "Data Fetching"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🗄️ Graph Databases",
          description: "Databases optimized for graph data structures",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Neo4j",
              description: "Leading graph database with Cypher query language",
              resources: ["Neo4j Guide", "Cypher Query Language", "Graph Modeling"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🌐 WebSockets",
          description: "Real-time bidirectional communication",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Socket.io",
              description: "Real-time communication library for web applications",
              resources: ["Socket.io Guide", "Real-time Apps", "WebSocket Protocol"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 Web Servers",
          description: "HTTP servers and reverse proxies",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Nginx",
              description: "High-performance web server and reverse proxy",
              resources: ["Nginx Guide", "Load Balancing", "SSL Configuration"],
              isCompleted: false,
            },
            {
              name: "Apache",
              description: "Popular open-source HTTP server",
              resources: ["Apache Guide", "Virtual Hosts", "Module Configuration"],
              isCompleted: false,
            },
            {
              name: "Caddy",
              description: "Modern web server with automatic HTTPS",
              resources: ["Caddy Guide", "Automatic HTTPS", "Server Configuration"],
              isCompleted: false,
            },
            {
              name: "IIS",
              description: "Microsoft's web server for Windows",
              resources: ["IIS Guide", "Windows Server", "ASP.NET Hosting"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏗️ Building for Scale",
          description: "Scalability patterns and performance optimization",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Migration Strategies",
              description: "Database and application migration techniques",
              resources: ["Migration Guide", "Zero-Downtime Deployment", "Data Migration"],
              isCompleted: false,
            },
            {
              name: "Horizontal vs Vertical Scaling",
              description: "Scaling strategies for growing applications",
              resources: ["Scaling Guide", "Load Distribution", "Performance Optimization"],
              isCompleted: false,
            },
            {
              name: "Building with Observability in mind",
              description: "Monitoring, logging, and tracing for production systems",
              resources: ["Observability Guide", "Monitoring Best Practices", "Distributed Tracing"],
              isCompleted: false,
            },
          ],
        },
      ],
      projects: [
        {
          title: "RESTful API with Authentication",
          description: "Build a complete REST API with user authentication and CRUD operations",
          difficulty: "Beginner",
          technologies: ["Node.js", "Express", "MongoDB", "JWT"],
        },
        {
          title: "Real-time Chat Application",
          description: "Create a real-time chat app with WebSocket support",
          difficulty: "Intermediate",
          technologies: ["Socket.io", "Redis", "PostgreSQL", "JWT"],
        },
        {
          title: "E-commerce Backend System",
          description: "Build a scalable e-commerce backend with payment integration",
          difficulty: "Intermediate",
          technologies: ["Microservices", "Docker", "PostgreSQL", "Redis"],
        },
        {
          title: "Task Management API",
          description: "Create a project management system with team collaboration",
          difficulty: "Intermediate",
          technologies: ["GraphQL", "PostgreSQL", "Redis", "Docker"],
        },
        {
          title: "Distributed File Storage System",
          description: "Build a scalable file storage system with CDN integration",
          difficulty: "Advanced",
          technologies: ["Microservices", "AWS S3", "Redis", "Docker", "Kubernetes"],
        },
      ],
    },
    devops: {
      title: "DevOps Engineer",
      description: "Master the practices of DevOps for efficient software delivery",
      icon: "🔧",
      difficulty: "Intermediate to Advanced",
      duration: "10-18 months",
      learners: "950K+",
      rating: 4.6,
      prerequisites: ["Linux basics", "Programming fundamentals", "Networking knowledge", "System administration"],
      sections: [
        {
          title: "🐧 Learn a Programming Language",
          description: "Foundation programming skills for automation",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Python",
              description: "Versatile language for automation and scripting",
              resources: ["Python for DevOps", "Automation Scripts", "Infrastructure as Code"],
              isCompleted: false,
            },
            {
              name: "Go",
              description: "Modern language for cloud-native applications",
              resources: ["Go for DevOps", "Kubernetes Development", "CLI Tools"],
              isCompleted: false,
            },
            {
              name: "Rust",
              description: "Systems programming for performance-critical tools",
              resources: ["Rust Systems Programming", "Performance Tools"],
              isCompleted: false,
            },
            {
              name: "JavaScript",
              description: "Scripting and automation with Node.js",
              resources: ["Node.js for DevOps", "Automation Tools", "CI/CD Scripts"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🐧 Operating System Concepts",
          description: "Deep understanding of operating systems",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Process Management",
              description: "Understanding processes, threads, and scheduling",
              resources: ["Process Management", "System Calls", "Process Monitoring"],
              isCompleted: false,
            },
            {
              name: "Threads and Concurrency",
              description: "Multi-threading and concurrent programming concepts",
              resources: ["Concurrency Guide", "Thread Safety", "Synchronization"],
              isCompleted: false,
            },
            {
              name: "Sockets",
              description: "Network programming and inter-process communication",
              resources: ["Socket Programming", "Network Communication", "IPC"],
              isCompleted: false,
            },
            {
              name: "POSIX Basics",
              description: "Portable Operating System Interface standards",
              resources: ["POSIX Guide", "Unix Standards", "System Programming"],
              isCompleted: false,
            },
            {
              name: "Networking Concepts",
              description: "TCP/IP, OSI model, and network protocols",
              resources: ["Network Fundamentals", "TCP/IP Guide", "Network Troubleshooting"],
              isCompleted: false,
            },
            {
              name: "Startup Management (initd)",
              description: "System initialization and service management",
              resources: ["Init Systems", "Service Management", "System Boot"],
              isCompleted: false,
            },
            {
              name: "Service Management (systemd)",
              description: "Modern Linux service and system manager",
              resources: ["systemd Guide", "Service Units", "System Management"],
              isCompleted: false,
            },
            {
              name: "I/O Management",
              description: "Input/output operations and file systems",
              resources: ["I/O Systems", "File Systems", "Storage Management"],
              isCompleted: false,
            },
            {
              name: "Virtualization",
              description: "Virtual machines and hypervisor technologies",
              resources: ["Virtualization Guide", "Hypervisors", "VM Management"],
              isCompleted: false,
            },
            {
              name: "Memory/Storage",
              description: "Memory management and storage systems",
              resources: ["Memory Management", "Storage Systems", "Performance Tuning"],
              isCompleted: false,
            },
            {
              name: "File Systems",
              description: "File system types, mounting, and management",
              resources: ["File Systems Guide", "ext4", "ZFS", "Btrfs"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🖥️ Learn to live in Terminal",
          description: "Master command-line tools and terminal operations",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Bash Scripting",
              description: "Shell scripting for automation and system administration",
              resources: ["Bash Guide", "Shell Scripting", "Advanced Bash"],
              isCompleted: false,
            },
            {
              name: "Vim/Nano/PowerShell/Emacs",
              description: "Text editors and command-line productivity tools",
              resources: ["Vim Mastery", "Editor Productivity", "Command Line Tools"],
              isCompleted: false,
            },
            {
              name: "Compiling apps from source",
              description: "Building software from source code",
              resources: ["Source Compilation", "Build Systems", "Package Management"],
              isCompleted: false,
            },
            {
              name: "System Performance",
              description: "Monitoring and optimizing system performance",
              resources: ["Performance Monitoring", "System Tuning", "Benchmarking"],
              isCompleted: false,
            },
            {
              name: "Text Manipulation Tools",
              description: "sed, awk, grep, and other text processing utilities",
              resources: ["Text Processing", "Regular Expressions", "Data Manipulation"],
              isCompleted: false,
            },
            {
              name: "Process Monitoring",
              description: "Monitoring running processes and system resources",
              resources: ["Process Management", "System Monitoring", "Resource Usage"],
              isCompleted: false,
            },
            {
              name: "Network Tools",
              description: "Network troubleshooting and monitoring tools",
              resources: ["Network Tools", "Troubleshooting", "Network Analysis"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🌐 Networking, Security and Protocols",
          description: "Network infrastructure and security fundamentals",
          duration: "6-8 weeks",
          topics: [
            {
              name: "HTTP/HTTPS",
              description: "Web protocols and secure communication",
              resources: ["HTTP Guide", "HTTPS Security", "Web Protocols"],
              isCompleted: false,
            },
            {
              name: "FTP/SFTP",
              description: "File transfer protocols and secure alternatives",
              resources: ["FTP Guide", "Secure File Transfer", "Protocol Security"],
              isCompleted: false,
            },
            {
              name: "SSL/TLS",
              description: "Cryptographic protocols for secure communication",
              resources: ["TLS Guide", "Certificate Management", "Encryption"],
              isCompleted: false,
            },
            {
              name: "SSH",
              description: "Secure Shell for remote access and administration",
              resources: ["SSH Guide", "Key Management", "Secure Access"],
              isCompleted: false,
            },
            {
              name: "Port Forwarding",
              description: "Network address translation and port management",
              resources: ["Port Forwarding", "NAT", "Network Configuration"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "☁️ What is and how to setup a ____",
          description: "Infrastructure components and services",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Reverse Proxy",
              description: "Load balancing and request routing",
              resources: ["Nginx", "HAProxy", "Load Balancing"],
              isCompleted: false,
            },
            {
              name: "Forward Proxy",
              description: "Client-side proxy configuration and management",
              resources: ["Proxy Configuration", "Squid", "Proxy Chains"],
              isCompleted: false,
            },
            {
              name: "Caching Server",
              description: "Content caching and performance optimization",
              resources: ["Redis", "Memcached", "Varnish"],
              isCompleted: false,
            },
            {
              name: "Load Balancer",
              description: "Distributing traffic across multiple servers",
              resources: ["Load Balancing", "High Availability", "Traffic Distribution"],
              isCompleted: false,
            },
            {
              name: "Firewall",
              description: "Network security and access control",
              resources: ["iptables", "UFW", "Network Security"],
              isCompleted: false,
            },
            {
              name: "Web Server",
              description: "HTTP server configuration and management",
              resources: ["Apache", "Nginx", "Server Configuration"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 Learn some CI/CD Tool",
          description: "Continuous Integration and Continuous Deployment",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Jenkins",
              description: "Open-source automation server for CI/CD",
              resources: ["Jenkins Guide", "Pipeline as Code", "Plugin Ecosystem"],
              isCompleted: false,
            },
            {
              name: "GitHub Actions",
              description: "GitHub's built-in CI/CD platform",
              resources: ["GitHub Actions", "Workflow Automation", "Action Marketplace"],
              isCompleted: false,
            },
            {
              name: "GitLab CI",
              description: "GitLab's integrated CI/CD solution",
              resources: ["GitLab CI/CD", "Pipeline Configuration", "Auto DevOps"],
              isCompleted: false,
            },
            {
              name: "Bamboo",
              description: "Atlassian's CI/CD server",
              resources: ["Bamboo Guide", "Build Plans", "Deployment Projects"],
              isCompleted: false,
            },
            {
              name: "Azure DevOps",
              description: "Microsoft's DevOps platform",
              resources: ["Azure DevOps", "Azure Pipelines", "Release Management"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📊 Learn to Monitor Software and Infrastructure",
          description: "Observability and monitoring systems",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Infrastructure Monitoring",
              description: "Server and infrastructure health monitoring",
              resources: ["Nagios", "Zabbix", "Infrastructure Monitoring"],
              isCompleted: false,
            },
            {
              name: "Application Monitoring",
              description: "Application performance and error tracking",
              resources: ["New Relic", "Datadog", "Application Performance"],
              isCompleted: false,
            },
            {
              name: "Logs Management",
              description: "Centralized logging and log analysis",
              resources: ["ELK Stack", "Splunk", "Log Management"],
              isCompleted: false,
            },
            {
              name: "Prometheus",
              description: "Open-source monitoring and alerting toolkit",
              resources: ["Prometheus Guide", "Metrics Collection", "Alerting"],
              isCompleted: false,
            },
            {
              name: "Grafana",
              description: "Analytics and interactive visualization platform",
              resources: ["Grafana Dashboards", "Data Visualization", "Monitoring"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "☁️ Cloud Providers",
          description: "Major cloud platforms and services",
          duration: "8-12 weeks",
          topics: [
            {
              name: "AWS",
              description: "Amazon Web Services cloud platform",
              resources: ["AWS Fundamentals", "EC2", "S3", "Lambda", "VPC"],
              isCompleted: false,
            },
            {
              name: "Google Cloud",
              description: "Google Cloud Platform services",
              resources: ["GCP Fundamentals", "Compute Engine", "Cloud Storage", "Kubernetes Engine"],
              isCompleted: false,
            },
            {
              name: "Azure",
              description: "Microsoft Azure cloud services",
              resources: ["Azure Fundamentals", "Virtual Machines", "App Service", "Azure DevOps"],
              isCompleted: false,
            },
            {
              name: "Digital Ocean",
              description: "Developer-focused cloud platform",
              resources: ["DigitalOcean Guide", "Droplets", "Kubernetes", "App Platform"],
              isCompleted: false,
            },
            {
              name: "Linode",
              description: "High-performance cloud computing platform",
              resources: ["Linode Guide", "Cloud Computing", "Object Storage"],
              isCompleted: false,
            },
            {
              name: "Vultr",
              description: "Global cloud hosting provider",
              resources: ["Vultr Platform", "Cloud Instances", "Block Storage"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "☁️ Cloud Design Patterns",
          description: "Architectural patterns for cloud applications",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Availability",
              description: "High availability patterns and fault tolerance",
              resources: ["HA Patterns", "Fault Tolerance", "Disaster Recovery"],
              isCompleted: false,
            },
            {
              name: "Data Management",
              description: "Data consistency and distributed data patterns",
              resources: ["Data Patterns", "CQRS", "Event Sourcing"],
              isCompleted: false,
            },
            {
              name: "Design and Implementation",
              description: "Scalable architecture and microservices patterns",
              resources: ["Cloud Architecture", "Microservices Patterns", "Scalability"],
              isCompleted: false,
            },
            {
              name: "Management and Monitoring",
              description: "Cloud resource management and observability",
              resources: ["Cloud Monitoring", "Resource Management", "Cost Optimization"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🐳 Container Orchestration",
          description: "Managing containerized applications at scale",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Kubernetes",
              description: "Container orchestration platform for automating deployment",
              resources: ["Kubernetes Guide", "Pod Management", "Services", "Ingress"],
              isCompleted: false,
            },
            {
              name: "Docker Swarm",
              description: "Docker's native clustering and orchestration tool",
              resources: ["Docker Swarm", "Service Discovery", "Load Balancing"],
              isCompleted: false,
            },
            {
              name: "Nomad",
              description: "HashiCorp's workload orchestrator",
              resources: ["Nomad Guide", "Job Scheduling", "Service Mesh"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🏗️ Infrastructure as Code",
          description: "Managing infrastructure through code",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Terraform",
              description: "Infrastructure provisioning and management tool",
              resources: ["Terraform Guide", "HCL", "State Management", "Modules"],
              isCompleted: false,
            },
            {
              name: "CloudFormation",
              description: "AWS infrastructure as code service",
              resources: ["CloudFormation", "AWS Templates", "Stack Management"],
              isCompleted: false,
            },
            {
              name: "Pulumi",
              description: "Modern infrastructure as code using familiar languages",
              resources: ["Pulumi Guide", "Multi-cloud", "Infrastructure Programming"],
              isCompleted: false,
            },
            {
              name: "Ansible",
              description: "Configuration management and application deployment",
              resources: ["Ansible Guide", "Playbooks", "Configuration Management"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 Configuration Management",
          description: "Automated configuration and deployment tools",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Ansible",
              description: "Agentless automation tool for configuration management",
              resources: ["Ansible Automation", "Playbook Development", "Inventory Management"],
              isCompleted: false,
            },
            {
              name: "Chef",
              description: "Configuration management tool using Ruby DSL",
              resources: ["Chef Guide", "Cookbooks", "Recipe Development"],
              isCompleted: false,
            },
            {
              name: "Puppet",
              description: "Declarative configuration management platform",
              resources: ["Puppet Guide", "Manifests", "Module Development"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔐 Secret Management",
          description: "Secure handling of sensitive information",
          duration: "2-3 weeks",
          topics: [
            {
              name: "Vault",
              description: "HashiCorp's tool for secrets management",
              resources: ["Vault Guide", "Secret Engines", "Authentication Methods"],
              isCompleted: false,
            },
            {
              name: "SOPS",
              description: "Simple and flexible tool for managing secrets",
              resources: ["SOPS Guide", "Encryption", "Key Management"],
              isCompleted: false,
            },
            {
              name: "Sealed Secrets",
              description: "Kubernetes controller for encrypted secrets",
              resources: ["Sealed Secrets", "Kubernetes Security", "Secret Encryption"],
              isCompleted: false,
            },
          ],
        },
      ],
      projects: [
        {
          title: "CI/CD Pipeline Setup",
          description: "Build a complete CI/CD pipeline with automated testing and deployment",
          difficulty: "Beginner",
          technologies: ["Jenkins", "Docker", "Git", "AWS"],
        },
        {
          title: "Infrastructure as Code Project",
          description: "Deploy a multi-tier application using Terraform and Ansible",
          difficulty: "Intermediate",
          technologies: ["Terraform", "Ansible", "AWS", "Docker"],
        },
        {
          title: "Kubernetes Cluster Management",
          description: "Set up and manage a production Kubernetes cluster",
          difficulty: "Intermediate",
          technologies: ["Kubernetes", "Helm", "Prometheus", "Grafana"],
        },
        {
          title: "Monitoring and Alerting System",
          description: "Implement comprehensive monitoring for microservices architecture",
          difficulty: "Advanced",
          technologies: ["Prometheus", "Grafana", "ELK Stack", "Kubernetes"],
        },
        {
          title: "Multi-Cloud Infrastructure",
          description: "Deploy applications across multiple cloud providers with disaster recovery",
          difficulty: "Advanced",
          technologies: ["Terraform", "Kubernetes", "AWS", "GCP", "Vault"],
        },
      ],
    },
    "full-stack": {
      title: "Full Stack Developer",
      description: "Complete guide to becoming a versatile full-stack developer",
      icon: "🚀",
      difficulty: "Beginner to Advanced",
      duration: "12-18 months",
      learners: "3.2M+",
      rating: 4.9,
      prerequisites: ["Basic computer skills", "Problem-solving mindset", "Willingness to learn"],
      sections: [
        {
          title: "🌐 Internet & Web Fundamentals",
          description: "Understanding how the web works end-to-end",
          duration: "3-4 weeks",
          topics: [
            {
              name: "How does the internet work?",
              description: "Complete understanding of internet infrastructure and protocols",
              resources: ["Internet Fundamentals", "Network Protocols", "Web Architecture"],
              isCompleted: false,
            },
            {
              name: "HTTP/HTTPS Protocol",
              description: "Web communication protocols and security",
              resources: ["HTTP Guide", "HTTPS Security", "Web Standards"],
              isCompleted: false,
            },
            {
              name: "Domain Names and DNS",
              description: "Domain name system and web addressing",
              resources: ["DNS Guide", "Domain Management", "Web Hosting"],
              isCompleted: false,
            },
            {
              name: "Web Browsers",
              description: "How browsers work and render web pages",
              resources: ["Browser Internals", "Rendering Process", "Developer Tools"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🎨 Frontend Development",
          description: "User interface and user experience development",
          duration: "16-20 weeks",
          topics: [
            {
              name: "HTML5",
              description: "Modern markup language for web structure",
              resources: ["HTML5 Guide", "Semantic HTML", "Accessibility"],
              isCompleted: false,
            },
            {
              name: "CSS3 & Responsive Design",
              description: "Styling and layout for all devices",
              resources: ["CSS3 Features", "Flexbox", "Grid", "Media Queries"],
              isCompleted: false,
            },
            {
              name: "JavaScript ES6+",
              description: "Modern JavaScript for interactive web applications",
              resources: ["Modern JavaScript", "ES6+ Features", "DOM Manipulation"],
              isCompleted: false,
            },
            {
              name: "Frontend Framework",
              description: "Choose React, Vue, or Angular for component-based development",
              resources: ["React Guide", "Vue.js", "Angular", "Component Architecture"],
              isCompleted: false,
            },
            {
              name: "State Management",
              description: "Managing application state in complex applications",
              resources: ["Redux", "Vuex", "NgRx", "Context API"],
              isCompleted: false,
            },
            {
              name: "CSS Frameworks",
              description: "Utility-first CSS and component libraries",
              resources: ["Tailwind CSS", "Bootstrap", "Material-UI", "Styled Components"],
              isCompleted: false,
            },
            {
              name: "Build Tools",
              description: "Modern development workflow and optimization",
              resources: ["Webpack", "Vite", "Parcel", "npm Scripts"],
              isCompleted: false,
            },
            {
              name: "Testing",
              description: "Frontend testing strategies and tools",
              resources: ["Jest", "Testing Library", "Cypress", "Playwright"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "⚙️ Backend Development",
          description: "Server-side development and API creation",
          duration: "16-20 weeks",
          topics: [
            {
              name: "Programming Language",
              description: "Master a backend programming language",
              resources: ["Node.js", "Python", "Java", "C#", "Go"],
              isCompleted: false,
            },
            {
              name: "Web Framework",
              description: "Backend framework for rapid development",
              resources: ["Express.js", "Django", "Spring Boot", "ASP.NET", "Gin"],
              isCompleted: false,
            },
            {
              name: "Database Design",
              description: "Relational and NoSQL database design",
              resources: ["PostgreSQL", "MongoDB", "Database Design", "SQL"],
              isCompleted: false,
            },
            {
              name: "API Development",
              description: "RESTful APIs and GraphQL development",
              resources: ["REST API", "GraphQL", "API Documentation", "Postman"],
              isCompleted: false,
            },
            {
              name: "Authentication & Authorization",
              description: "User management and security implementation",
              resources: ["JWT", "OAuth", "Session Management", "Security Best Practices"],
              isCompleted: false,
            },
            {
              name: "Caching Strategies",
              description: "Performance optimization through caching",
              resources: ["Redis", "Memcached", "CDN", "Application Caching"],
              isCompleted: false,
            },
            {
              name: "Message Queues",
              description: "Asynchronous processing and communication",
              resources: ["RabbitMQ", "Apache Kafka", "Message Patterns"],
              isCompleted: false,
            },
            {
              name: "Testing",
              description: "Backend testing strategies and implementation",
              resources: ["Unit Testing", "Integration Testing", "API Testing"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🗄️ Database Management",
          description: "Data storage and management systems",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Relational Databases",
              description: "SQL databases and relational design",
              resources: ["PostgreSQL", "MySQL", "SQL Mastery", "Database Design"],
              isCompleted: false,
            },
            {
              name: "NoSQL Databases",
              description: "Document, key-value, and graph databases",
              resources: ["MongoDB", "Redis", "Neo4j", "Database Selection"],
              isCompleted: false,
            },
            {
              name: "Database Optimization",
              description: "Performance tuning and query optimization",
              resources: ["Indexing", "Query Optimization", "Performance Monitoring"],
              isCompleted: false,
            },
            {
              name: "Data Modeling",
              description: "Designing efficient data structures",
              resources: ["Data Modeling", "Normalization", "Schema Design"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 Version Control & Collaboration",
          description: "Code management and team collaboration",
          duration: "3-4 weeks",
          topics: [
            {
              name: "Git Fundamentals",
              description: "Version control basics and workflows",
              resources: ["Git Guide", "Branching Strategies", "Merge vs Rebase"],
              isCompleted: false,
            },
            {
              name: "GitHub/GitLab",
              description: "Repository hosting and collaboration features",
              resources: ["GitHub Guide", "Pull Requests", "Code Review"],
              isCompleted: false,
            },
            {
              name: "Git Workflows",
              description: "Team collaboration and branching strategies",
              resources: ["Git Flow", "GitHub Flow", "Team Workflows"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🚀 DevOps & Deployment",
          description: "Application deployment and infrastructure",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Containerization",
              description: "Docker for application packaging and deployment",
              resources: ["Docker Guide", "Container Best Practices", "Multi-stage Builds"],
              isCompleted: false,
            },
            {
              name: "Cloud Platforms",
              description: "Deploy applications to cloud providers",
              resources: ["AWS", "Google Cloud", "Azure", "Vercel", "Netlify"],
              isCompleted: false,
            },
            {
              name: "CI/CD Pipelines",
              description: "Automated testing and deployment",
              resources: ["GitHub Actions", "Jenkins", "GitLab CI", "Deployment Automation"],
              isCompleted: false,
            },
            {
              name: "Monitoring & Logging",
              description: "Application observability and debugging",
              resources: ["Application Monitoring", "Log Management", "Error Tracking"],
              isCompleted: false,
            },
            {
              name: "Web Servers",
              description: "Server configuration and management",
              resources: ["Nginx", "Apache", "Load Balancing", "SSL/TLS"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔒 Security Best Practices",
          description: "Application security and data protection",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Web Security",
              description: "Common vulnerabilities and protection strategies",
              resources: ["OWASP Top 10", "XSS Prevention", "CSRF Protection"],
              isCompleted: false,
            },
            {
              name: "Data Protection",
              description: "Encryption and secure data handling",
              resources: ["Data Encryption", "GDPR Compliance", "Privacy Protection"],
              isCompleted: false,
            },
            {
              name: "Secure Authentication",
              description: "Robust user authentication systems",
              resources: ["Password Security", "Multi-factor Authentication", "Session Security"],
              isCompleted: false,
            },
            {
              name: "API Security",
              description: "Securing APIs and web services",
              resources: ["API Security", "Rate Limiting", "Input Validation"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📱 Mobile Development (Optional)",
          description: "Extending to mobile platforms",
          duration: "6-8 weeks",
          topics: [
            {
              name: "React Native",
              description: "Cross-platform mobile development with React",
              resources: ["React Native Guide", "Mobile UI", "Native Modules"],
              isCompleted: false,
            },
            {
              name: "Progressive Web Apps",
              description: "Web apps with native-like features",
              resources: ["PWA Guide", "Service Workers", "App Manifest"],
              isCompleted: false,
            },
            {
              name: "Flutter",
              description: "Google's UI toolkit for mobile development",
              resources: ["Flutter Guide", "Dart Language", "Widget Development"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🧪 Testing Strategies",
          description: "Comprehensive testing across the stack",
          duration: "4-6 weeks",
          topics: [
            {
              name: "Unit Testing",
              description: "Testing individual components and functions",
              resources: ["Jest", "Testing Best Practices", "Test-Driven Development"],
              isCompleted: false,
            },
            {
              name: "Integration Testing",
              description: "Testing component interactions",
              resources: ["API Testing", "Database Testing", "Service Integration"],
              isCompleted: false,
            },
            {
              name: "End-to-End Testing",
              description: "Full application workflow testing",
              resources: ["Cypress", "Playwright", "User Journey Testing"],
              isCompleted: false,
            },
            {
              name: "Performance Testing",
              description: "Load testing and performance optimization",
              resources: ["Load Testing", "Performance Monitoring", "Optimization"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🎯 Advanced Topics",
          description: "Advanced full-stack development concepts",
          duration: "8-12 weeks",
          topics: [
            {
              name: "Microservices Architecture",
              description: "Distributed system design and implementation",
              resources: ["Microservices Guide", "Service Communication", "Distributed Systems"],
              isCompleted: false,
            },
            {
              name: "GraphQL",
              description: "Modern API query language and runtime",
              resources: ["GraphQL Guide", "Apollo", "Schema Design"],
              isCompleted: false,
            },
            {
              name: "Real-time Applications",
              description: "WebSockets and real-time communication",
              resources: ["WebSocket", "Socket.io", "Real-time Architecture"],
              isCompleted: false,
            },
            {
              name: "Serverless Architecture",
              description: "Function-as-a-Service and serverless patterns",
              resources: ["AWS Lambda", "Serverless Framework", "Edge Computing"],
              isCompleted: false,
            },
            {
              name: "Web Performance",
              description: "Optimization techniques for web applications",
              resources: ["Performance Optimization", "Core Web Vitals", "Caching Strategies"],
              isCompleted: false,
            },
          ],
        },
      ],
      projects: [
        {
          title: "Personal Portfolio Website",
          description: "Full-stack portfolio with admin panel and blog functionality",
          difficulty: "Beginner",
          technologies: ["React", "Node.js", "MongoDB", "Express"],
        },
        {
          title: "Task Management Application",
          description: "Collaborative project management tool with real-time updates",
          difficulty: "Intermediate",
          technologies: ["React", "Node.js", "PostgreSQL", "Socket.io", "JWT"],
        },
        {
          title: "E-commerce Platform",
          description: "Complete online store with payment integration and admin dashboard",
          difficulty: "Intermediate",
          technologies: ["React", "Node.js", "PostgreSQL", "Stripe", "Redis"],
        },
        {
          title: "Social Media Platform",
          description: "Full-featured social network with real-time messaging",
          difficulty: "Advanced",
          technologies: ["React", "Node.js", "PostgreSQL", "Redis", "WebSocket", "AWS S3"],
        },
        {
          title: "Learning Management System",
          description: "Educational platform with video streaming and progress tracking",
          difficulty: "Advanced",
          technologies: ["React", "Node.js", "PostgreSQL", "Redis", "AWS", "Docker"],
        },
      ],
    },
    "ai-engineer": {
      title: "AI Engineer",
      description: "Comprehensive roadmap to becoming an AI/ML engineer in 2024",
      icon: "🤖",
      difficulty: "Intermediate to Advanced",
      duration: "15-24 months",
      learners: "750K+",
      rating: 4.8,
      prerequisites: ["Programming fundamentals", "Mathematics background", "Statistics knowledge", "Linear algebra"],
      sections: [
        {
          title: "🐍 Programming Foundations",
          description: "Essential programming skills for AI development",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Python Mastery",
              description: "Advanced Python programming for data science and AI",
              resources: ["Python for Data Science", "Advanced Python", "Python Best Practices"],
              isCompleted: false,
            },
            {
              name: "Data Structures & Algorithms",
              description: "Efficient algorithms and data structures for AI applications",
              resources: ["Algorithms for AI", "Data Structures", "Computational Complexity"],
              isCompleted: false,
            },
            {
              name: "Object-Oriented Programming",
              description: "OOP principles for scalable AI systems",
              resources: ["OOP in Python", "Design Patterns", "Software Architecture"],
              isCompleted: false,
            },
            {
              name: "Version Control",
              description: "Git and collaboration for AI projects",
              resources: ["Git for Data Science", "DVC", "MLOps Workflows"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📊 Mathematics & Statistics",
          description: "Mathematical foundations for machine learning",
          duration: "8-12 weeks",
          topics: [
            {
              name: "Linear Algebra",
              description: "Vectors, matrices, and linear transformations",
              resources: ["Linear Algebra for ML", "Matrix Operations", "Eigenvalues"],
              isCompleted: false,
            },
            {
              name: "Calculus",
              description: "Differential calculus for optimization",
              resources: ["Calculus for ML", "Gradient Descent", "Optimization"],
              isCompleted: false,
            },
            {
              name: "Statistics & Probability",
              description: "Statistical inference and probability theory",
              resources: ["Statistics for ML", "Probability Theory", "Bayesian Statistics"],
              isCompleted: false,
            },
            {
              name: "Discrete Mathematics",
              description: "Logic, set theory, and graph theory",
              resources: ["Discrete Math", "Graph Theory", "Combinatorics"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "📈 Data Science Fundamentals",
          description: "Data manipulation and analysis skills",
          duration: "8-10 weeks",
          topics: [
            {
              name: "NumPy",
              description: "Numerical computing with Python",
              resources: ["NumPy Guide", "Array Operations", "Broadcasting"],
              isCompleted: false,
            },
            {
              name: "Pandas",
              description: "Data manipulation and analysis library",
              resources: ["Pandas Guide", "Data Cleaning", "Data Transformation"],
              isCompleted: false,
            },
            {
              name: "Matplotlib & Seaborn",
              description: "Data visualization and plotting",
              resources: ["Data Visualization", "Statistical Plots", "Interactive Plots"],
              isCompleted: false,
            },
            {
              name: "Jupyter Notebooks",
              description: "Interactive development environment",
              resources: ["Jupyter Guide", "Notebook Best Practices", "JupyterLab"],
              isCompleted: false,
            },
            {
              name: "Data Preprocessing",
              description: "Cleaning and preparing data for ML",
              resources: ["Data Cleaning", "Feature Engineering", "Data Quality"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🤖 Machine Learning Fundamentals",
          description: "Core machine learning concepts and algorithms",
          duration: "12-16 weeks",
          topics: [
            {
              name: "Supervised Learning",
              description: "Classification and regression algorithms",
              resources: ["Supervised Learning", "Decision Trees", "SVM", "Random Forest"],
              isCompleted: false,
            },
            {
              name: "Unsupervised Learning",
              description: "Clustering and dimensionality reduction",
              resources: ["Clustering", "PCA", "K-means", "Hierarchical Clustering"],
              isCompleted: false,
            },
            {
              name: "Model Evaluation",
              description: "Metrics and validation techniques",
              resources: ["Model Evaluation", "Cross-validation", "Performance Metrics"],
              isCompleted: false,
            },
            {
              name: "Feature Engineering",
              description: "Creating and selecting relevant features",
              resources: ["Feature Engineering", "Feature Selection", "Dimensionality Reduction"],
              isCompleted: false,
            },
            {
              name: "Scikit-learn",
              description: "Machine learning library for Python",
              resources: ["Scikit-learn Guide", "ML Pipelines", "Model Selection"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🧠 Deep Learning",
          description: "Neural networks and deep learning frameworks",
          duration: "12-16 weeks",
          topics: [
            {
              name: "Neural Network Fundamentals",
              description: "Perceptrons, backpropagation, and optimization",
              resources: ["Neural Networks", "Backpropagation", "Gradient Descent"],
              isCompleted: false,
            },
            {
              name: "TensorFlow/Keras",
              description: "Deep learning framework for building neural networks",
              resources: ["TensorFlow Guide", "Keras Tutorial", "Model Building"],
              isCompleted: false,
            },
            {
              name: "PyTorch",
              description: "Dynamic neural network framework",
              resources: ["PyTorch Guide", "Dynamic Graphs", "Autograd"],
              isCompleted: false,
            },
            {
              name: "Convolutional Neural Networks",
              description: "CNNs for computer vision applications",
              resources: ["CNN Guide", "Image Classification", "Computer Vision"],
              isCompleted: false,
            },
            {
              name: "Recurrent Neural Networks",
              description: "RNNs and LSTMs for sequence data",
              resources: ["RNN Guide", "LSTM", "Sequence Modeling"],
              isCompleted: false,
            },
            {
              name: "Transfer Learning",
              description: "Leveraging pre-trained models",
              resources: ["Transfer Learning", "Pre-trained Models", "Fine-tuning"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔤 Natural Language Processing",
          description: "Text processing and language understanding",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Text Preprocessing",
              description: "Tokenization, stemming, and text cleaning",
              resources: ["NLP Preprocessing", "NLTK", "spaCy"],
              isCompleted: false,
            },
            {
              name: "Word Embeddings",
              description: "Word2Vec, GloVe, and semantic representations",
              resources: ["Word Embeddings", "Word2Vec", "GloVe"],
              isCompleted: false,
            },
            {
              name: "Transformers",
              description: "Attention mechanisms and transformer architecture",
              resources: ["Transformer Guide", "Attention Mechanism", "BERT"],
              isCompleted: false,
            },
            {
              name: "Large Language Models",
              description: "GPT, BERT, and modern language models",
              resources: ["LLM Guide", "GPT", "BERT", "Fine-tuning LLMs"],
              isCompleted: false,
            },
            {
              name: "Hugging Face",
              description: "Pre-trained models and NLP pipelines",
              resources: ["Hugging Face", "Transformers Library", "Model Hub"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "👁️ Computer Vision",
          description: "Image processing and computer vision techniques",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Image Processing",
              description: "Basic image operations and filtering",
              resources: ["OpenCV", "Image Processing", "Computer Vision"],
              isCompleted: false,
            },
            {
              name: "Object Detection",
              description: "YOLO, R-CNN, and object detection algorithms",
              resources: ["Object Detection", "YOLO", "R-CNN"],
              isCompleted: false,
            },
            {
              name: "Image Segmentation",
              description: "Semantic and instance segmentation",
              resources: ["Image Segmentation", "U-Net", "Mask R-CNN"],
              isCompleted: false,
            },
            {
              name: "Generative Models",
              description: "GANs and image generation techniques",
              resources: ["GANs", "Image Generation", "Style Transfer"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🚀 MLOps & Production",
          description: "Deploying and maintaining ML systems",
          duration: "8-10 weeks",
          topics: [
            {
              name: "Model Deployment",
              description: "Serving ML models in production",
              resources: ["Model Deployment", "Flask API", "FastAPI", "Docker"],
              isCompleted: false,
            },
            {
              name: "Model Monitoring",
              description: "Tracking model performance and drift",
              resources: ["Model Monitoring", "Data Drift", "Performance Tracking"],
              isCompleted: false,
            },
            {
              name: "MLflow",
              description: "ML lifecycle management platform",
              resources: ["MLflow Guide", "Experiment Tracking", "Model Registry"],
              isCompleted: false,
            },
            {
              name: "Kubernetes for ML",
              description: "Container orchestration for ML workloads",
              resources: ["Kubernetes", "ML Pipelines", "Kubeflow"],
              isCompleted: false,
            },
            {
              name: "Cloud ML Platforms",
              description: "AWS SageMaker, Google AI Platform, Azure ML",
              resources: ["Cloud ML", "SageMaker", "Google AI", "Azure ML"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🔧 AI Engineering Tools",
          description: "Tools and frameworks for AI development",
          duration: "6-8 weeks",
          topics: [
            {
              name: "Data Pipeline Tools",
              description: "Apache Airflow, Prefect, and workflow orchestration",
              resources: ["Data Pipelines", "Apache Airflow", "Workflow Orchestration"],
              isCompleted: false,
            },
            {
              name: "Feature Stores",
              description: "Managing and serving ML features",
              resources: ["Feature Stores", "Feast", "Feature Engineering"],
              isCompleted: false,
            },
            {
              name: "Model Versioning",
              description: "DVC, Git LFS, and model version control",
              resources: ["Model Versioning", "DVC", "Git LFS"],
              isCompleted: false,
            },
            {
              name: "A/B Testing for ML",
              description: "Experimental design for ML systems",
              resources: ["A/B Testing", "Experimental Design", "Statistical Testing"],
              isCompleted: false,
            },
          ],
        },
        {
          title: "🎯 Specialized AI Domains",
          description: "Advanced AI applications and research areas",
          duration: "12-16 weeks",
          topics: [
            {
              name: "Reinforcement Learning",
              description: "Agent-based learning and decision making",
              resources: ["Reinforcement Learning", "Q-Learning", "Policy Gradients"],
              isCompleted: false,
            },
            {
              name: "Generative AI",
              description: "GANs, VAEs, and generative models",
              resources: ["Generative AI", "GANs", "VAEs", "Diffusion Models"],
              isCompleted: false,
            },
            {
              name: "AI Ethics & Fairness",
              description: "Responsible AI development and bias mitigation",
              resources: ["AI Ethics", "Fairness in ML", "Bias Detection"],
              isCompleted: false,
            },
            {
              name: "Edge AI",
              description: "Deploying AI on edge devices and mobile",
              resources: ["Edge AI", "TensorFlow Lite", "Mobile AI"],
              isCompleted: false,
            },
            {
              name: "AutoML",
              description: "Automated machine learning and neural architecture search",
              resources: ["AutoML", "Neural Architecture Search", "Automated Feature Engineering"],
              isCompleted: false,
            },
          ],
        },
      ],
      projects: [
        {
          title: "Image Classification System",
          description: "Build a CNN-based image classifier with web interface",
          difficulty: "Beginner",
          technologies: ["Python", "TensorFlow", "Flask", "OpenCV"],
        },
        {
          title: "Sentiment Analysis API",
          description: "NLP-based sentiment analysis service with REST API",
          difficulty: "Intermediate",
          technologies: ["Python", "BERT", "FastAPI", "Docker"],
        },
        {
          title: "Recommendation System",
          description: "Collaborative filtering recommendation engine",
          difficulty: "Intermediate",
          technologies: ["Python", "Scikit-learn", "Pandas", "Redis"],
        },
        {
          title: "Chatbot with LLM",
          description: "Conversational AI using large language models",
          difficulty: "Advanced",
          technologies: ["Python", "Transformers", "Hugging Face", "FastAPI"],
        },
        {
          title: "MLOps Pipeline",
          description: "End-to-end ML pipeline with monitoring and deployment",
          difficulty: "Advanced",
          technologies: ["Python", "MLflow", "Kubernetes", "Prometheus", "Grafana"],
        },
      ],
    },
  }

  const roadmap = roadmapData[slug] || {
    title: t("roadmapNotFound"),
    description: t("roadmapNotFoundDescription"),
    icon: "🚧",
    sections: [],
    projects: [],
  }

  return (
    <div className="container mx-auto px-4 py-8">
      <div className="mb-8">
        <Link href="/">
          <Button
            variant="ghost"
            className="text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white mb-4"
          >
            <ArrowLeft className="h-4 w-4 mr-2" />
            {t("backToRoadmaps")}
          </Button>
        </Link>

        <div className="flex flex-col lg:flex-row lg:items-start lg:space-x-8 mb-8">
          <div className="flex-1">
            <div className="flex items-center space-x-4 mb-4">
              <span className="text-4xl">{roadmap.icon}</span>
              <div>
                <h1 className="text-3xl font-bold text-slate-900 dark:text-white">{roadmap.title}</h1>
                <p className="text-slate-600 dark:text-slate-400">{roadmap.description}</p>
              </div>
            </div>

            {roadmap.difficulty && (
              <div className="flex flex-wrap items-center gap-4 mb-6">
                <div className="flex items-center space-x-2">
                  <Target className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Difficulty:</strong> {roadmap.difficulty}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Clock className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Duration:</strong> {roadmap.duration}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Users className="h-4 w-4 text-slate-500" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Learners:</strong> {roadmap.learners}
                  </span>
                </div>
                <div className="flex items-center space-x-2">
                  <Star className="h-4 w-4 text-yellow-500 fill-current" />
                  <span className="text-sm text-slate-600 dark:text-slate-400">
                    <strong>Rating:</strong> {roadmap.rating}/5
                  </span>
                </div>
              </div>
            )}

            {roadmap.prerequisites && (
              <div className="mb-6">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-2">Prerequisites</h3>
                <ul className="list-disc list-inside space-y-1">
                  {roadmap.prerequisites.map((prereq: string, index: number) => (
                    <li key={index} className="text-slate-600 dark:text-slate-400 text-sm">
                      {prereq}
                    </li>
                  ))}
                </ul>
              </div>
            )}
          </div>

          {roadmap.projects && roadmap.projects.length > 0 && (
            <div className="lg:w-80 mt-8 lg:mt-0">
              <div className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm">
                <h3 className="text-lg font-semibold text-slate-900 dark:text-white mb-4 flex items-center">
                  <Code className="h-5 w-5 mr-2" />
                  Practice Projects
                </h3>
                <div className="space-y-4">
                  {roadmap.projects.map((project: any, index: number) => (
                    <div key={index} className="border-l-4 border-purple-500 pl-4">
                      <h4 className="font-medium text-slate-900 dark:text-white text-sm">{project.title}</h4>
                      <p className="text-xs text-slate-600 dark:text-slate-400 mb-2">{project.description}</p>
                      <div className="flex items-center justify-between">
                        <Badge
                          variant={
                            project.difficulty === "Beginner"
                              ? "secondary"
                              : project.difficulty === "Intermediate"
                                ? "default"
                                : "destructive"
                          }
                          className="text-xs"
                        >
                          {project.difficulty}
                        </Badge>
                      </div>
                      <div className="flex flex-wrap gap-1 mt-2">
                        {project.technologies.slice(0, 3).map((tech: string, techIndex: number) => (
                          <span
                            key={techIndex}
                            className="text-xs bg-slate-100 dark:bg-slate-700 text-slate-600 dark:text-slate-400 px-2 py-1 rounded"
                          >
                            {tech}
                          </span>
                        ))}
                        {project.technologies.length > 3 && (
                          <span className="text-xs text-slate-500">+{project.technologies.length - 3} more</span>
                        )}
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>

      <div className="grid gap-6">
        {roadmap.sections.map((section: any, index: number) => (
          <div
            key={index}
            className="bg-white dark:bg-slate-800/50 border border-slate-200 dark:border-slate-700 rounded-lg p-6 shadow-sm"
          >
            <div className="flex items-center justify-between mb-4">
              <h2 className="text-xl font-semibold text-slate-900 dark:text-white">{section.title}</h2>
              {section.duration && (
                <Badge variant="outline" className="text-xs">
                  <Clock className="h-3 w-3 mr-1" />
                  {section.duration}
                </Badge>
              )}
            </div>
            {section.description && (
              <p className="text-slate-600 dark:text-slate-400 mb-4 text-sm">{section.description}</p>
            )}
            <div className="grid gap-3">
              {section.topics.map((topic: any, topicIndex: number) => (
                <div
                  key={topicIndex}
                  className="flex items-start space-x-3 p-4 bg-slate-50 hover:bg-slate-100 dark:bg-slate-700/50 dark:hover:bg-slate-700 transition-colors cursor-pointer rounded-lg border border-slate-200 dark:border-slate-600"
                >
                  <Circle className="h-5 w-5 text-slate-500 dark:text-slate-400 mt-0.5 flex-shrink-0" />
                  <div className="flex-1 min-w-0">
                    <h3 className="font-medium text-slate-900 dark:text-white text-sm">{topic.name}</h3>
                    {topic.description && (
                      <p className="text-slate-600 dark:text-slate-400 text-xs mt-1">{topic.description}</p>
                    )}
                    {topic.resources && (
                      <div className="flex flex-wrap gap-1 mt-2">
                        {topic.resources.map((resource: string, resourceIndex: number) => (
                          <span
                            key={resourceIndex}
                            className="text-xs bg-blue-100 dark:bg-blue-900/30 text-blue-700 dark:text-blue-300 px-2 py-1 rounded"
                          >
                            <BookOpen className="h-3 w-3 inline mr-1" />
                            {resource}
                          </span>
                        ))}
                      </div>
                    )}
                  </div>
                  <div className="flex items-center space-x-2">
                    {topic.isCompleted ? (
                      <div className="h-5 w-5 bg-green-500 rounded-full flex items-center justify-center">
                        <Zap className="h-3 w-3 text-white" />
                      </div>
                    ) : (
                      <div className="h-5 w-5 border-2 border-slate-300 dark:border-slate-600 rounded-full"></div>
                    )}
                  </div>
                </div>
              ))}
            </div>
          </div>
        ))}
      </div>

      {roadmap.sections.length === 0 && (
        <div className="text-center py-12">
          <div className="text-6xl mb-4">🚧</div>
          <h2 className="text-2xl font-semibold text-slate-900 dark:text-white mb-2">{t("comingSoon")}</h2>
          <p className="text-slate-600 dark:text-slate-400">{t("roadmapInDevelopment")}</p>
        </div>
      )}
    </div>
  )
}
