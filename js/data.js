/* ==========================================================================
   CYBRIX Portfolio Data — Single Source of Truth
   All details are verified and honest (no fabricated metrics or skill %).
   Update this file anytime to add new projects, skills, or milestones.
   ========================================================================== */

window.CYBRIX_DATA = {
  profile: {
    name: 'Gaurav Shinde',
    brand: 'CYBRIX',
    role: 'Aspiring Developer',
    education: 'First-Year Engineering Student',
    branch: 'Computer Science & Data Science',
    email: 'gauravshinde8275@gmail.com',
    github: 'https://github.com/gauravshinde8275-pixel',
    instagram: 'https://www.instagram.com/itzz_gauravshinde/',
    linkedin: 'https://www.linkedin.com/in/nakul-shelke-9113b6431',
    headline: 'Building Ideas Into Digital Experiences.',
    competition: 'BEAUTY & THE BUG · BEAUTY_04',
    typingRoles: [
      'Aspiring Developer',
      'CS & Data Science Student',
      'Frontend & UI/UX Builder',
      'AI & Prompt Engineering Learner',
      'Problem Solver'
    ]
  },

  /* Honest qualitative learning stages (no fabricated percentages) */
  stageNames: {
    1: 'Exploring',
    2: 'Foundations',
    3: 'Practicing',
    4: 'Actively Using'
  },

  skillCategories: [
    {
      id: 'programming',
      title: 'Programming Languages',
      icon: 'code',
      skills: [
        {
          id: 'python',
          name: 'Python',
          stage: 3,
          stageLabel: 'Practicing',
          description:
            'Used for scripting, foundational Data Science exploration, automation ideas, and prototyping AI-assisted study and workflow tools.',
          milestone: 'Practicing clean functions, data handling, and beginner-to-intermediate automation scripts.',
          focusAreas: ['Problem Solving', 'Scripting', 'Data Basics', 'AI Prototypes'],
          projects: ['smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'c',
          name: 'C',
          stage: 3,
          stageLabel: 'Practicing',
          description:
            'Core academic language for understanding memory, loops, conditionals, pointers, functions, and structured programming logic.',
          milestone: 'First-year engineering lab exercises and structured logic foundations.',
          focusAreas: ['Structured Logic', 'Functions', 'Loops & Arrays', 'Memory Basics'],
          projects: []
        },
        {
          id: 'cpp',
          name: 'C++',
          stage: 2,
          stageLabel: 'Foundations',
          description:
            'Building object-oriented programming habits and algorithmic discipline to prepare for data structures and performance-oriented software.',
          milestone: 'Transitioning from procedural C logic toward modular OOP concepts.',
          focusAreas: ['OOP Basics', 'Syntax & Logic', 'Problem Solving'],
          projects: ['ai-video-editor']
        }
      ]
    },
    {
      id: 'web',
      title: 'Web Development',
      icon: 'globe',
      skills: [
        {
          id: 'html',
          name: 'HTML5',
          stage: 4,
          stageLabel: 'Actively Using',
          description:
            'Semantic document architecture, accessible landmarks, validated forms, SEO metadata, Open Graph tags, and clean responsive structure.',
          milestone: 'Applied across CYBRIX, Tours & Travelling, and Cafe Ordering websites.',
          focusAreas: ['Semantic Tags', 'Accessibility', 'SEO Meta', 'Forms'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'css',
          name: 'CSS3',
          stage: 4,
          stageLabel: 'Actively Using',
          description:
            'Responsive Grid/Flexbox layouts, design-token custom properties, Dark/Light theme switching, 3D perspective depth, and reduced-motion animations.',
          milestone: 'Built the complete dual Dark Premium & Light Minimal design system for CYBRIX.',
          focusAreas: ['Design Tokens', 'Grid & Flexbox', 'Animations', 'Responsive UI'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          stage: 3,
          stageLabel: 'Practicing',
          description:
            'Interactive DOM architecture, real-time filtering and sorting, accessible modals, command palettes, Canvas graphics, and client-side validation.',
          milestone: 'Powering CYBRIX interactive features, 3D projection canvas, and local FAQ guide.',
          focusAreas: ['DOM Events', 'State & Filters', 'Canvas 3D', 'Validation'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'nodejs',
          name: 'Node.js',
          stage: 2,
          stageLabel: 'Foundations',
          description:
            'Exploring server-side JavaScript basics, local tooling scripts, static dev servers, and future API foundations for full-stack student apps.',
          milestone: 'Used for local tooling scripts; planning REST API learning next.',
          focusAreas: ['Runtime Basics', 'Tooling Scripts', 'API Roadmap'],
          projects: ['smart-study-assistant']
        }
      ]
    },
    {
      id: 'other',
      title: 'Design, Data & AI',
      icon: 'sparkles',
      skills: [
        {
          id: 'github',
          name: 'GitHub',
          stage: 3,
          stageLabel: 'Practicing',
          description:
            'Organizing project repositories, structured README documentation, version control basics, and deployment preparation for Vercel.',
          milestone: 'Maintaining portfolio and project work under github.com/gauravshinde8275-pixel.',
          focusAreas: ['Version Control', 'Documentation', 'Deploy Prep'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'uiux',
          name: 'UI/UX Design',
          stage: 4,
          stageLabel: 'Actively Using',
          description:
            'Visual hierarchy, color contrast pairing, typography systems, micro-interactions, responsive layouts, and thoughtful light/dark mode consistency.',
          milestone: 'Entry build for the BEAUTY & THE BUG — BEAUTY_04 Best UI Portfolio statement.',
          focusAreas: ['Visual Hierarchy', 'Color Contrast', 'Typography', 'Micro-Interactions'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'data-science',
          name: 'Data Science',
          stage: 2,
          stageLabel: 'Foundations',
          description:
            'Core undergraduate branch focusing on structured data thinking, analysis fundamentals, visualization concepts, and Python-based exploration.',
          milestone: 'First-year CS & Data Science academic curriculum track.',
          focusAreas: ['Data Thinking', 'Python Track', 'Analytics Concepts'],
          projects: ['smart-study-assistant']
        },
        {
          id: 'ai-prompt',
          name: 'AI / Prompt Engineering',
          stage: 4,
          stageLabel: 'Actively Using',
          description:
            'Structuring clear prompts and AI-assisted development workflows (including Google Antigravity) to accelerate ideation, prototyping, debugging, and iteration.',
          milestone: 'Applied during CYBRIX design iteration and Smart Study / Video Editor concepts.',
          focusAreas: ['Prompt Design', 'AI Workflows', 'Rapid Prototyping', 'Debugging'],
          projects: ['smart-study-assistant', 'ai-video-editor']
        }
      ]
    }
  ],

  /* Ecosystem clusters linking categories visually */
  ecosystem: [
    {
      title: 'Foundation Layer',
      desc: 'Logic & systems thinking',
      items: ['C', 'C++', 'Python']
    },
    {
      title: 'Interface Layer',
      desc: 'Crafted web experiences',
      items: ['HTML5', 'CSS3', 'JavaScript', 'UI/UX Design']
    },
    {
      title: 'Intelligence Layer',
      desc: 'Data, AI & shipping',
      items: ['Node.js', 'Data Science', 'AI / Prompt Engineering', 'GitHub']
    }
  ],

  projects: [
    {
      id: 'tours-travelling',
      title: 'Tours & Travelling Website',
      shortTitle: 'Tours & Travel',
      category: 'web',
      categoryLabel: 'Web Development',
      status: 'completed',
      statusLabel: 'Completed',
      statusRank: 1,
      featuredRank: 1,
      year: '2026',
      role: 'Frontend Developer & UI Designer',
      timeline: 'Academic / Personal Build',
      image: 'assets/images/project-tours.jpg',
      imageAlt: 'UI showcase of the Tours and Travelling website featuring mountain and coastal destinations',
      keywords: 'tours travel vacation booking destinations itinerary mountain coastal html css js web',
      summary:
        'A responsive travel discovery and itinerary showcase website designed to help travelers browse curated mountain, coastal, and adventure packages effortlessly.',
      problem:
        'Many travel sites overload visitors with cluttered tables, dense pricing text, and weak visual storytelling, making destination discovery stressful on mobile screens.',
      solution:
        'Focused on clean destination cards with scenic photography, scannable itinerary pills (duration, terrain, highlights), generous spacing, and a streamlined booking inquiry section.',
      outcome:
        'A responsive, mobile-friendly frontend showcase structured cleanly for future CMS or live booking API integration.',
      approach:
        'Built with semantic HTML5, modular CSS Grid/Flexbox layouts, and clear typographic hierarchy tuned for desktop, tablet, and phone viewports.',
      features: [
        'Destination discovery cards with itinerary tags & highlight previews',
        'Atmospheric hero section showcasing alpine and coastal escapes',
        'Responsive multi-column grid adapting cleanly from phone to desktop',
        'Streamlined inquiry section with clear interactive feedback',
        'Consistent typography contrast and visual spacing rhythm',
        'Maintainable frontend structure ready for future API integration'
      ],
      gallery: [
        { src: 'assets/images/project-tours.jpg', caption: 'Full Showcase — Hero & Destination Cards View', focus: 'center center' },
        { src: 'assets/images/project-tours.jpg', caption: 'Destinations — Cards & Itinerary Pills', focus: 'left center', zoom: true },
        { src: 'assets/images/project-tours.jpg', caption: 'Editorial Angle — Right Showcase Detail', focus: 'right center', zoom: true }
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Responsive UI', 'UI/UX Design'],
      githubUrl: 'https://github.com/gauravshinde8275-pixel',
      githubLabel: 'View on GitHub',
      demoUrl: '',
      demoNote: 'Live demo URL is not connected yet. Add your deployed URL in js/data.js to activate it.'
    },
    {
      id: 'cafe-ordering',
      title: 'Cafe Ordering Website',
      shortTitle: 'Cafe Ordering',
      category: 'web',
      categoryLabel: 'Web Development',
      status: 'completed',
      statusLabel: 'Completed',
      statusRank: 1,
      featuredRank: 2,
      year: '2026',
      role: 'UI/UX Designer & Frontend Builder',
      timeline: 'Personal Web Project',
      image: 'assets/images/project-cafe.jpg',
      imageAlt: 'UI showcase of the Cafe Ordering website featuring specialty coffee menu cards and cart sidebar',
      keywords: 'cafe coffee ordering menu cart espresso restaurant food frontend web',
      summary:
        'An editorial specialty cafe ordering experience combining atmospheric coffee photography, structured menu categories, and a live interactive order cart flow.',
      problem:
        'Digital food and cafe menus often sacrifice brand warmth for clunky, unappealing forms that slow down casual browsing and repeat ordering.',
      solution:
        'Paired an editorial dark-espresso aesthetic and warm amber accents with clean categorized menu cards and an always-clear order cart summary sidebar.',
      outcome:
        'A cohesive specialty cafe interface demonstrating clean visual branding paired with practical cart-management interaction logic.',
      approach:
        'Designed mobile-first touch targets, clear price hierarchy, and straightforward add/remove quantity logic keeping the checkout path intuitive.',
      features: [
        'Categorized digital menu for espresso, cold brews, and baked items',
        'Interactive order cart sidebar with quantity & subtotal updates',
        'Editorial dark-espresso palette with warm amber contrast highlights',
        'Touch-friendly mobile controls designed for quick phone browsing',
        'Clean order summary prepared for future pickup/payment workflows',
        'Strong typographic contrast keeping pricing readable at a glance'
      ],
      gallery: [
        { src: 'assets/images/project-cafe.jpg', caption: 'Full Showcase — Specialty Cafe Interface', focus: 'center center' },
        { src: 'assets/images/project-cafe.jpg', caption: 'Coffee Hero — Editorial Feature Card', focus: 'left center', zoom: true },
        { src: 'assets/images/project-cafe.jpg', caption: 'Menu & Cart — Grid & Order Sidebar', focus: 'right center', zoom: true }
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Cart Logic', 'UI/UX Design'],
      githubUrl: 'https://github.com/gauravshinde8275-pixel',
      githubLabel: 'View on GitHub',
      demoUrl: '',
      demoNote: 'Live demo URL is not connected yet. Add your deployed URL in js/data.js to activate it.'
    },
    {
      id: 'smart-study-assistant',
      title: 'Smart Study Assistant',
      shortTitle: 'Study Assistant',
      category: 'ai',
      categoryLabel: 'AI & Productivity',
      status: 'progress',
      statusLabel: 'In Progress',
      statusRank: 2,
      featuredRank: 3,
      year: '2026',
      role: 'Creator, UI Designer & Developer',
      timeline: 'Ongoing Student Build',
      image: 'assets/images/project-study.jpg',
      imageAlt: 'UI showcase of the Smart Study Assistant dashboard with Pomodoro timer, streaks, and flashcards',
      keywords: 'smart study assistant pomodoro flashcards tasks streaks analytics ai python productivity',
      summary:
        'An AI-assisted study workspace tailored for engineering students — combining focus timers, task checklists, flashcards, and habit streak analytics in one clean hub.',
      problem:
        'Switching between separate timer apps, to-do lists, flashcard decks, and note files creates constant friction during exam prep and coding lab weeks.',
      solution:
        'Designed a unified glassmorphic dashboard placing a circular Pomodoro focus timer, prioritized task list, revision flashcards, and streak visuals side by side.',
      outcome:
        'Currently in active development — UI dashboard direction defined, planning local persistence and future Node.js / Python quiz features.',
      approach:
        'Blending clean data-dashboard aesthetics with calming electric-blue and soft-violet accents so students can stay focused during long study blocks.',
      features: [
        'Circular Pomodoro focus timer with work and break session cues',
        'Daily study task checklist grouped by priority',
        'Smart flashcard stack layout for active-recall revision',
        'Weekly study streak visual analytics bar chart concept',
        'Planned AI prompt-assisted note summarizing & study plans',
        'Future Node.js + Python backend roadmap for cross-device sync'
      ],
      gallery: [
        { src: 'assets/images/project-study.jpg', caption: 'Full Showcase — Unified Study Dashboard', focus: 'center center' },
        { src: 'assets/images/project-study.jpg', caption: 'Focus Timer — Pomodoro & Streak Panel', focus: 'left center', zoom: true },
        { src: 'assets/images/project-study.jpg', caption: 'Study Tools — Flashcards & Checklist', focus: 'right center', zoom: true }
      ],
      tech: ['HTML5', 'CSS3', 'JavaScript', 'Python', 'AI / Prompting', 'Data Science'],
      githubUrl: 'https://github.com/gauravshinde8275-pixel',
      githubLabel: 'Follow Progress',
      demoUrl: '',
      demoNote: 'In active development. Add a live prototype link in js/data.js once deployed.'
    },
    {
      id: 'ai-video-editor',
      title: 'AI Reference Video Editing Software',
      shortTitle: 'AI Video Editor',
      category: 'ai',
      categoryLabel: 'AI & Creative Tools',
      status: 'prototype',
      statusLabel: 'Prototype',
      statusRank: 3,
      featuredRank: 4,
      year: '2026',
      role: 'Product Concept & Interface Designer',
      timeline: 'Concept & R&D Phase',
      image: 'assets/images/project-video.jpg',
      imageAlt: 'UI showcase of the AI Reference Video Editing Software with timeline, preview monitor, and style match panel',
      keywords: 'ai reference video editing software timeline color grade waveform python cpp prototype',
      summary:
        'A reference-driven video editing concept where creators provide a style reference clip and receive AI-guided pacing cuts, waveform alignment, and color-grade matching.',
      problem:
        'Achieving consistent color grading, pacing rhythm, and audio-synced cuts manually takes hours of trial and error for student video creators.',
      solution:
        'Conceptualized a familiar dark multi-track timeline paired with an AI Style Match panel offering tone-curve visual matching and grade controls inspired by a chosen reference clip.',
      outcome:
        'UI prototype and architecture concept completed; serving as a long-term R&D project bridging creative tools, Python/C++ media pipelines, and AI.',
      approach:
        'Designed a distraction-free low-glare studio workspace keeping the preview monitor central, tracks organized below, and reference-matching sliders accessible on the side.',
      features: [
        'Multi-track editing timeline concept with distinct clip blocks',
        'Audio waveform visualization lane for beat-synced cut alignment',
        'Central preview monitor framed for low-glare dark-room focus',
        'AI Style Match side panel with tone curve & grading sliders',
        'Prompt-driven edit suggestion workflow exploration',
        'Planned Python / C++ research track for future media processing'
      ],
      gallery: [
        { src: 'assets/images/project-video.jpg', caption: 'Full Showcase — Pro Dark Video Editor Workspace', focus: 'center center' },
        { src: 'assets/images/project-video.jpg', caption: 'Timeline View — Preview Monitor & Tracks', focus: 'left center', zoom: true },
        { src: 'assets/images/project-video.jpg', caption: 'Style Match — AI Color Grade Panel', focus: 'right center', zoom: true }
      ],
      tech: ['Python', 'C++', 'AI / Prompting', 'UI/UX Design', 'Video Workflow'],
      githubUrl: 'https://github.com/gauravshinde8275-pixel',
      githubLabel: 'GitHub Profile',
      demoUrl: '',
      demoNote: 'Currently in UI prototyping & architecture research phase.'
    }
  ],

  education: [
    {
      period: '2025 — Present',
      kind: 'Education · Active',
      title: 'First-Year Engineering — Computer Science & Data Science',
      organization: 'Undergraduate Engineering Track',
      summary:
        'Building strong foundations in computing, mathematics, programming logic, and data-driven problem solving while creating real portfolio projects alongside coursework.',
      highlights: [
        'Core branch focus on Computer Science fundamentals & Data Science principles',
        'Hands-on practice with structured programming in C, C++, and Python',
        'Applying classroom logic directly to web interfaces and software concepts'
      ]
    },
    {
      period: '2026',
      kind: 'Skill Milestone',
      title: 'Programming & Modern Web Development',
      organization: 'Self-Directed Learning & Projects',
      summary:
        'Expanded from console programming fundamentals into designing responsive, accessible, interactive web experiences using HTML5, CSS3, JavaScript, and early Node.js exploration.',
      highlights: [
        'Built Tours & Travelling Website and Cafe Ordering Website interfaces',
        'Adopted semantic HTML, CSS design tokens, and mobile-first responsive grids',
        'Started organizing projects cleanly on GitHub with proper documentation'
      ]
    },
    {
      period: '2026',
      kind: 'Competition Entry',
      title: 'CYBRIX Portfolio — BEAUTY & THE BUG',
      organization: 'BEAUTY_04 — Best UI: Personal Student Portfolio Page',
      summary:
        'Architected CYBRIX with dual Dark Premium & Light Minimal themes, real-time 3D interactive projection canvas, Ctrl+K command palette, accessible patterns, and AI-assisted development workflows via Google Antigravity.',
      highlights: [
        'Honest skill stage ecosystem, searchable project showcase, and case-study modals',
        'Zero-dependency 3D stage (Core, Cube, Helix) with drag-to-spin inertia',
        'PWA offline manifest, custom 404 page, SEO structured data, and print-ready CSS'
      ]
    },
    {
      period: 'Next Horizon',
      kind: 'Future Roadmap',
      title: 'Full-Stack Engineering, Data Science & AI',
      organization: 'Ongoing Growth Goals',
      summary:
        'Committed to evolving CYBRIX continuously throughout engineering with deeper backend builds, verified certifications, hackathon entries, and real-world collaborations.',
      highlights: [
        'Develop full-stack applications with Node.js, Python, and databases',
        'Deepen hands-on Data Science workflows and practical AI systems',
        'Earn verified certifications and contribute to hackathons & team projects'
      ]
    }
  ],

  /* Strictly verified info only — zero fabricated awards or certificates */
  achievements: [
    {
      kind: 'Competition Entry',
      status: 'Submitted / Active',
      title: 'BEAUTY & THE BUG — BEAUTY_04',
      org: 'UI Design Competition · Best UI: Personal Student Portfolio Page',
      summary:
        'Built the CYBRIX portfolio end-to-end featuring dual Dark Premium & Light Minimal themes, a zero-dependency interactive 3D hero stage, Ctrl+K command palette, and full responsive QA verification.'
    },
    {
      kind: 'Digital Identity',
      status: 'Launched',
      title: 'CYBRIX Personal Brand & Portfolio',
      org: 'Independent Engineering Project',
      summary:
        'Designed a maintainable, data-driven portfolio architecture (js/data.js) engineered to grow continuously with new projects, certifications, and milestones each semester.'
    },
    {
      kind: 'Certifications Roadmap',
      status: 'Upcoming',
      title: 'Verified Credentials & Courses',
      org: 'CS, Data Science & Full-Stack Track',
      summary:
        'No fabricated certificates are listed here. Verified completion certificates in Python, Data Science, Web Development, and Git/GitHub will be added directly as earned.'
    }
  ],

  /* Rule-based FAQ responses for the clearly labeled Portfolio FAQ Assistant */
  faqSuggestions: [
    'Who is Gaurav?',
    'What skills are listed?',
    'Show me the projects',
    'How can I contact Gaurav?',
    'Tell me about BEAUTY_04',
    'Resume & GitHub'
  ]
};
