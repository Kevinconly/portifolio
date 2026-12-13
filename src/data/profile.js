export const PROFILE = {
  name: 'Kevin Sezerano',
  monogram: 'KS',
  role: 'Software Developer',
  location: 'Kigali, Rwanda',
  coordinates: '1.9441° S, 30.0619° E',
  education: {
    credential: 'Secondary School Graduate in Software Development (Level 5 SOD)',
    summary:
      'Completed formal technical training in Software Development (Level 5 SOD), building a foundation across application engineering, databases, web technologies, and structured problem solving.',
  },
  headline:
    'Software developer building reliable web, mobile, and backend systems.',
  intro:
    'Based in Kigali, Rwanda, I design and build practical software across mobile apps, full-stack web platforms, RESTful APIs, and applied data processing.',
  availability:
    'Open to junior software developer roles, internships, and collaborative engineering projects.',
  interests: [
    {
      title: 'Software Engineering',
      description:
        'Structuring readable, modular codebases with clear boundaries between UI, business logic, and data storage.',
    },
    {
      title: 'Web Application Development',
      description:
        'Building accessible, responsive client interfaces paired with structured backend services.',
    },
    {
      title: 'Mobile Application Development',
      description:
        'Creating cross-platform mobile experiences in Flutter with attention to offline-first reliability.',
    },
    {
      title: 'Backend Engineering',
      description:
        'Designing APIs, request validation, and relational data schemas with Python and Node.js ecosystems.',
    },
    {
      title: 'Artificial Intelligence & Data Processing',
      description:
        'Exploring data preparation, analytical workflows, and machine learning pipelines using Python.',
    },
  ],
  philosophy: [
    {
      title: 'Offline Resilience First',
      detail:
        'Software should stay dependable even under intermittent connectivity, prioritizing local state integrity and predictable recovery.',
    },
    {
      title: 'Clarity Over Complexity',
      detail:
        'Favoring straightforward architectures, clean database schemas, and readable modules that remain easy to extend over time.',
    },
    {
      title: 'Honest Craft',
      detail:
        'Shipping software grounded in real user problems—from daily personal reflection to community record preservation and urban transport coordination.',
    },
  ],
  links: {
    email: import.meta.env.VITE_CONTACT_EMAIL || '',
    github: import.meta.env.VITE_GITHUB_URL || '',
    linkedin: import.meta.env.VITE_LINKEDIN_URL || '',
    contactEndpoint: import.meta.env.VITE_CONTACT_ENDPOINT || '',
  },
};
