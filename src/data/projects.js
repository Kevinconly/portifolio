export const PROJECTS = [
  {
    slug: 'echojournal',
    title: 'EchoJournal',
    category: 'Mobile',
    tagline: 'Offline-first personal journaling and mood reflection application.',
    summary:
      'An offline-first mobile journaling application built with Flutter, designed to give users a private, reliable space for daily reflection, mood insights, and portable data backup without requiring an active internet connection.',
    technologies: ['Flutter', 'Dart', 'Local Storage', 'Backup & Restore'],
    mockupType: 'mobile',
    mockupLabel: 'Mobile UI Schematic · App Screenshot Pending',
    problem:
      'Many journaling tools depend on constant cloud connectivity or mandatory accounts, which creates friction for everyday writing and raises privacy concerns for personal reflections.',
    features: [
      'Offline-first local data storage so entries remain accessible anytime without network access.',
      'Structured personal reflection flow with clean entry creation, browsing, and editing.',
      'Mood insights summarizing emotional patterns across recorded journal entries.',
      'Built-in backup and restoration workflow allowing users to export and recover their journal archive safely.',
    ],
    challenges: [
      {
        challenge: 'Ensuring zero data loss during offline writes and device transitions.',
        solution:
          'Structured local persistence cleanly and implemented deterministic export/import backup and restoration routines so users keep full ownership of their records.',
      },
      {
        challenge: 'Surfacing meaningful mood trends without cluttering the writing experience.',
        solution:
          'Separated distraction-free entry capture from a dedicated reflection insights view that aggregates recorded mood tags over time.',
      },
    ],
    repoUrl: null,
    repoStatus: 'Repository link pending public release',
    demoUrl: null,
    demoStatus: 'Mobile build — no public web demo',
    featured: true,
  },
  {
    slug: 'saferide-kigali',
    title: 'SafeRide Kigali',
    category: 'Full-Stack Web',
    tagline: 'Transportation and ride-management platform.',
    summary:
      'A web-based transportation and ride-management platform connecting web interfaces, structured backend APIs, and relational database management to coordinate rides and operational records.',
    technologies: ['Web Development', 'Backend APIs', 'SQL', 'Database Management'],
    mockupType: 'desktop',
    mockupLabel: 'Web UI Schematic · App Screenshot Pending',
    problem:
      'Coordinating rides, trip statuses, and driver or passenger records manually leads to fragmented communication and inconsistent tracking across trips.',
    features: [
      'Web interface for managing ride requests, active trip details, and schedule overview.',
      'Backend API endpoints handling ride lifecycle transitions and input validation.',
      'Relational database management tracking users, ride records, and status history.',
      'Clear separation between client views, API routes, and persistent data storage.',
    ],
    challenges: [
      {
        challenge: 'Keeping ride state consistent across concurrent requests and updates.',
        solution:
          'Modeled explicit trip statuses in the relational schema and enforced server-side validation through dedicated backend API endpoints.',
      },
      {
        challenge: 'Structuring ride queries so operational views stay straightforward to maintain.',
        solution:
          'Normalized core entities in SQL and organized backend handlers around predictable resource endpoints.',
      },
    ],
    repoUrl: null,
    repoStatus: 'Repository link pending public release',
    demoUrl: null,
    demoStatus: 'Not publicly deployed',
    featured: true,
  },
  {
    slug: 'nazarene-church-archive',
    title: 'Nazarene Church Archive',
    category: 'Full-Stack Web',
    tagline: 'Digital archive for preserving and browsing church records.',
    summary:
      'A full-stack digital archive web application built with React, Tailwind CSS, Node.js, and Express to organize, search, and preserve historical church records in a structured digital repository.',
    technologies: ['React', 'Tailwind CSS', 'Node.js', 'Express'],
    mockupType: 'desktop',
    mockupLabel: 'Web UI Schematic · App Screenshot Pending',
    problem:
      'Physical church records, documents, and historical milestones are vulnerable to misplacement or degradation and become difficult for administrators and members to locate over time.',
    features: [
      'Responsive React and Tailwind CSS interface tailored for browsing archived records clearly.',
      'Node.js and Express backend serving structured archive endpoints and record retrieval.',
      'Categorized record organization enabling faster lookup by date, topic, or collection.',
      'Clean archival presentation emphasizing readability and long-term record preservation.',
    ],
    challenges: [
      {
        challenge: 'Presenting varied historical records in a uniform, easy-to-scan layout.',
        solution:
          'Designed reusable React card and detail components styled with Tailwind CSS to standardize metadata fields across archive entries.',
      },
      {
        challenge: 'Delivering responsive browsing between frontend views and server data.',
        solution:
          'Built clean REST endpoints in Express with clear payload shapes for listing and inspecting individual archive items.',
      },
    ],
    repoUrl: null,
    repoStatus: 'Repository link pending public release',
    demoUrl: null,
    demoStatus: 'Not publicly deployed',
    featured: true,
  },
];

export function getProjectBySlug(slug) {
  return PROJECTS.find((project) => project.slug === slug) || null;
}
