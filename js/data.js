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
          description: 'Scripting, data basics, and AI-assisted study/workflow prototypes.',
          milestone: 'Practicing clean functions and automation scripts.',
          focusAreas: ['Problem Solving', 'Scripting', 'Data Basics', 'AI Prototypes'],
          projects: ['smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'c',
          name: 'C',
          stage: 3,
          stageLabel: 'Practicing',
          description: 'Academic foundation for memory, pointers, loops, and structured logic.',
          milestone: 'First-year engineering labs and logic exercises.',
          focusAreas: ['Structured Logic', 'Functions', 'Loops & Arrays', 'Memory Basics'],
          projects: []
        },
        {
          id: 'cpp',
          name: 'C++',
          stage: 2,
          stageLabel: 'Foundations',
          description: 'Learning OOP and problem-solving speed for data structures.',
          milestone: 'Moving from C basics to modular OOP.',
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
          description: 'Semantic, accessible page structure, forms, and SEO metadata.',
          milestone: 'Used in CYBRIX, Travel, and Cafe projects.',
          focusAreas: ['Semantic Tags', 'Accessibility', 'SEO Meta', 'Forms'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'css',
          name: 'CSS3',
          stage: 4,
          stageLabel: 'Actively Using',
          description: 'Responsive Grid/Flexbox, tokens, themes, and 3D hover polish.',
          milestone: 'Powers CYBRIX dark/light themes and layout.',
          focusAreas: ['Design Tokens', 'Grid & Flexbox', 'Animations', 'Responsive UI'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'javascript',
          name: 'JavaScript',
          stage: 3,
          stageLabel: 'Practicing',
          description: 'Interactive DOM logic, filters, modals, Canvas 3D, and validation.',
          milestone: 'Drives CYBRIX interactions and FAQ guide.',
          focusAreas: ['DOM Events', 'State & Filters', 'Canvas 3D', 'Validation'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant']
        },
        {
          id: 'nodejs',
          name: 'Node.js',
          stage: 2,
          stageLabel: 'Foundations',
          description: 'Server-side JS basics, local tooling, and future API fundamentals.',
          milestone: 'Used for local scripts; REST APIs next.',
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
          description: 'Repos, README docs, version control, and Vercel deploy prep.',
          milestone: 'Active at github.com/gauravshinde8275-pixel.',
          focusAreas: ['Version Control', 'Documentation', 'Deploy Prep'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'uiux',
          name: 'UI/UX Design',
          stage: 4,
          stageLabel: 'Actively Using',
          description: 'Visual hierarchy, contrast, typography, and responsive layouts.',
          milestone: 'Built for BEAUTY & THE BUG (BEAUTY_04).',
          focusAreas: ['Visual Hierarchy', 'Color Contrast', 'Typography', 'Micro-Interactions'],
          projects: ['tours-travelling', 'cafe-ordering', 'smart-study-assistant', 'ai-video-editor']
        },
        {
          id: 'data-science',
          name: 'Data Science',
          stage: 2,
          stageLabel: 'Foundations',
          description: 'Structured data thinking, Python analysis, and visualization basics.',
          milestone: 'First-year CS & Data Science curriculum.',
          focusAreas: ['Data Thinking', 'Python Track', 'Analytics Concepts'],
          projects: ['smart-study-assistant']
        },
        {
          id: 'ai-prompt',
          name: 'AI / Prompt Engineering',
          stage: 4,
          stageLabel: 'Actively Using',
          description: 'Clear prompting and AI-assisted building with Google Antigravity.',
          milestone: 'Used across CYBRIX and AI app concepts.',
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
      summary: 'Responsive travel discovery site with destination cards and itinerary pills.',
      problem: 'Travel sites often overwhelm visitors with cluttered tables on mobile.',
      solution: 'Clean destination cards, scannable itinerary badges, and a simple inquiry flow.',
      outcome: 'Mobile-friendly showcase ready for future booking APIs.',
      approach: 'Semantic HTML5 and CSS Grid tuned for phone, tablet, and desktop.',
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
      summary: 'Specialty cafe menu and interactive order cart with warm editorial UI.',
      problem: 'Many cafe menus feel clunky and lose brand warmth on mobile.',
      solution: 'Categorized coffee cards paired with a clean live cart sidebar.',
      outcome: 'Cohesive digital menu with smooth add/remove order logic.',
      approach: 'Mobile-first touch targets, clear pricing, and simple cart updates.',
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
      summary: 'Student study hub with Pomodoro timer, tasks, flashcards, and streaks.',
      problem: 'Juggling separate timer, task, and note apps breaks focus.',
      solution: 'Unified dashboard placing timers, checklists, and flashcards together.',
      outcome: 'Active build — planning local storage and quiz features next.',
      approach: 'Calm dark-glass workspace built for long engineering study sessions.',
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
      summary: 'Reference-guided video editor concept with AI pacing and color matching.',
      problem: 'Manual color grading and beat-synced cuts take hours for creators.',
      solution: 'Multi-track timeline paired with an AI Style Match grading panel.',
      outcome: 'UI prototype complete; long-term R&D into Python/C++ media tools.',
      approach: 'Low-glare studio layout keeping the preview and tracks front and center.',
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
      summary: 'Core computing, math, programming logic, and data foundations.',
      highlights: [
        'Computer Science & Data Science branch focus',
        'Structured labs in C, C++, and Python',
        'Turning coursework into practical web builds'
      ]
    },
    {
      period: '2026',
      kind: 'Skill Milestone',
      title: 'Programming & Modern Web Development',
      organization: 'Self-Directed Learning & Projects',
      summary: 'Expanded from console logic into responsive HTML, CSS, and JS apps.',
      highlights: [
        'Built Tours & Travelling and Cafe Ordering UIs',
        'Mastered tokens, Grid/Flexbox, and mobile layouts',
        'Documented projects cleanly on GitHub'
      ]
    },
    {
      period: '2026',
      kind: 'Competition Entry',
      title: 'CYBRIX Portfolio — BEAUTY & THE BUG',
      organization: 'BEAUTY_04 — Best UI Portfolio Page',
      summary: 'Built CYBRIX with Sky Blue themes, 3D stage, and Ctrl+K launcher.',
      highlights: [
        'Honest skill stages & searchable case studies',
        'Interactive 3D Core / Cube / Helix canvas',
        'PWA, custom 404, SEO & print-ready CSS'
      ]
    },
    {
      period: 'Next Horizon',
      kind: 'Future Roadmap',
      title: 'Full-Stack, Data Science & AI',
      organization: 'Ongoing Growth Goals',
      summary: 'Growing CYBRIX with backends, hackathons, and verified credentials.',
      highlights: [
        'Node.js & Python full-stack APIs',
        'Data Science pipelines & AI workflows',
        'Hackathons, internships & team builds'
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
      summary: 'CYBRIX entry featuring Sky Blue themes, 3D stage, and responsive polish.'
    },
    {
      kind: 'Digital Identity',
      status: 'Launched',
      title: 'CYBRIX Personal Brand',
      org: 'Independent Engineering Project',
      summary: 'Data-driven portfolio built to evolve cleanly every semester.'
    },
    {
      kind: 'Certifications Roadmap',
      status: 'Upcoming',
      title: 'Verified Credentials',
      org: 'CS, Data Science & Full-Stack',
      summary: 'Verified certificates will be added here as completed.'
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
