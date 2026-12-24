export interface Project {
  id: number
  title: string
  shortDescription: string
  categoryLabel: string
  image: string | null
  techStack: string[]
  githubUrl: string
  repoType: 'public' | 'private'
}

export const currentProjects: Project[] = [
  {
    id: 1,
    title: 'Study Match',
    shortDescription:
      'AI Flashcard web application that generates flashcards based on user-provided topics using Groq API.',
    categoryLabel: 'Web App',
    image: null,
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Shadcn'],
    githubUrl: 'https://github.com/edisonmalasan/study-match-app',
    repoType: 'private',
  },
  {
    id: 2,
    title: 'MaftyCV',
    shortDescription:
      'A resume app builder that allows users to create and customize their resumes using a variety of templates',
    categoryLabel: 'Web App',
    image: null,
    techStack: ['React', 'TypeScript', 'Node.js', 'Express', 'Supabase', 'Shadcn'],
    githubUrl: 'https://github.com/edisonmalasan/mafty-cv-app',
    repoType: 'private',
  },
  {
    id: 3,
    title: 'SAMCIS Marketplace',
    shortDescription:
      'A Progressive Web App marketplace project for School of Accountancy, Management, Computing and Information Studies (SAMCIS) by Integrated Confedaracy(ICON) with collabaration with Young Entrepreneurs Society(YES). This repository contains a frontend (React) and backend (Spring) used for development.',
    categoryLabel: 'Web App',
    image: '/current-projects/ICON.png',
    techStack: [
      'Spring Boot',
      'React',
      'TypeScript',
      'Node.js',
      'MongoDB',
      'Docker',
      'JWT',
      'OAuth',
    ],
    githubUrl: 'https://github.com/Integrated-Confederacy-ICON/samcis-marketplace',
    repoType: 'private',
  },
]

export const projects: Project[] = [
  {
    id: 1,
    title: 'NaviBites',
    shortDescription:
      'Full-stack food ordering system for university canteens with dual-login and vendor dashboards.',
    categoryLabel: 'Web App',
    image: '/projects/navi-bites.png',
    techStack: ['React', 'TypeScript', 'Express', 'Node.js', 'MongoDB'],
    githubUrl: 'https://github.com/edisonmalasan/NaviBites',
    repoType: 'public',
  },
  {
    id: 2,
    title: 'Discord Auto Message + React',
    shortDescription:
      'Python automation script for messaging and reacting on Discord with smart rate limit handling.',
    categoryLabel: 'Script',
    image: '/projects/python.png',
    techStack: ['Python', 'Discord API', 'REST'],
    githubUrl: 'https://github.com/edisonmalasan/edison-scripts/tree/main/Discord/auto-message',
    repoType: 'public',
  },
  {
    id: 3,
    title: 'Discord Auto Reply',
    shortDescription: 'Auto-reply script using WebSockets with memory tracking and auto-reconnect',
    categoryLabel: 'Script',
    image: '/projects/python.png',
    techStack: ['Python', 'WebSockets', 'Discord API'],
    githubUrl: 'https://github.com/edisonmalasan/edison-scripts/tree/main/Discord/auto-reply',
    repoType: 'public',
  },
  {
    id: 4,
    title: 'Growtopia Auto Cave Blast',
    shortDescription:
      'Fully automated cave blast gacha with anti-ban systems and Discord webhook reporting.',
    categoryLabel: 'Script',
    image: '/projects/growtopia.png',
    techStack: ['Lua', 'Discord Webhooks', 'Pathfinding'],
    githubUrl: 'https://github.com/edisonmalasan/growtopia-auto-caveblast',
    repoType: 'private',
  },
  {
    id: 5,
    title: 'Halperin Hotel',
    shortDescription:
      'Playing around with a UI concept that mixes luxurious Beverly Hills hotel vibes with Dead Island 2.',
    categoryLabel: 'Website',
    image: '/projects/halperin-hotel.jpg',
    techStack: ['React', 'Tailwind CSS', 'Next.js', 'SHADCN UI'],
    githubUrl: 'https://github.com/edisonmalasan/halperin-hotel',
    repoType: 'public',
  },
  {
    id: 7,
    title: 'Identifruit',
    shortDescription:
      'AI-powered mobile app that identifies fruits through photos and shows nutritional info.',
    categoryLabel: 'Mobile App',
    image: '/projects/identifruit.png',
    techStack: ['Kotlin', 'Pytorch', 'Firebase'],
    githubUrl: 'https://github.com/edisonmalasan/IdentiFruit-App',
    repoType: 'public',
  },
  {
    id: 6,
    title: 'Fields M.D.',
    shortDescription:
      "Community-centered health portal for parents to access children's medical records in real-time.",
    categoryLabel: 'Web App',
    image: '/projects/fields-md.png',
    techStack: ['PHP', 'Laravel', 'MySQL'],
    githubUrl: 'https://github.com/edisonmalasan/HCI-Fields-MD',
    repoType: 'public',
  },
  {
    id: 8,
    title: 'Growtopia Auto Plant',
    shortDescription:
      'High-speed auto-planter script that scans a 100×52 world grid with auto-refill system.',
    categoryLabel: 'Script',
    image: '/projects/growtopia.png',
    techStack: ['Lua', 'Pathfinding', 'Packet Handling'],
    githubUrl: 'https://github.com/edisonmalasan/growtopia-auto-plant',
    repoType: 'public',
  },
  {
    id: 9,
    title: 'Growtopia Auto Spam',
    shortDescription:
      'Automated chat messaging script with randomized delays to mimic human typing patterns.',
    categoryLabel: 'Script',
    image: '/projects/growtopia.png',
    techStack: ['Lua', 'Packet Injection'],
    githubUrl: 'https://github.com/edisonmalasan/growtopia-auto-spam',
    repoType: 'public',
  },
  {
    id: 10,
    title: 'Growtopia Rotation',
    shortDescription:
      'Multi-world farming automation handling harvesting and planting across multiple accounts.',
    categoryLabel: 'Script',
    image: '/projects/growtopia.png',
    techStack: ['Lua', 'Webhooks', 'Multi-threading'],
    githubUrl: 'https://github.com/edisonmalasan/growtopia-auto-rotation',
    repoType: 'public',
  },
]

export const certifications = [
  {
    id: 3,
    title: 'IBM Cloud Essentials',
    issuer: 'IBM',
    year: '2026',
    image: null,
    credentialUrl: 'https://www.ibm.com/training/credentials',
  },
  {
    id: 1,
    title: 'Dr. Angela Yu Web Development Bootcamp',
    issuer: 'Udemy',
    year: '2025',
    image: '/certifications/angelayu-bootcamp.png',
    credentialUrl:
      'https://udemy-certificate.s3.amazonaws.com/pdf/UC-172f4a96-4119-4ea7-b9af-f9bd8c5f23af.pdf',
  },
  {
    id: 5,
    title: 'JavaScript Algorithms and Data Structures',
    issuer: 'freeCodeCamp',
    year: '2025',
    image: null,
    credentialUrl: 'https://www.freecodecamp.org/certification',
  },
  {
    id: 4,
    title: 'Responsive Web Design Certification',
    issuer: 'freeCodeCamp',
    year: '2025',
    image: null,
    credentialUrl: 'https://www.freecodecamp.org/certification',
  },
]

export const techStack = [
  {
    title: 'Languages',
    items: [
      {
        name: 'JavaScript',
        tier: 'S',
      },
      {
        name: 'TypeScript',
        tier: 'S',
      },
      { name: 'Lua', tier: 'A' },
      { name: 'Java', tier: 'A' },
      { name: 'Python', tier: 'A' },
    ],
  },
  {
    title: 'Frontend & Frameworks',
    items: [
      { name: 'React', tier: 'S' },
      {
        name: 'Tailwind',
        tier: 'S',
      },
      {
        name: 'Shadcn',
        tier: 'S',
      },
      { name: 'Next.js', tier: 'A' },
      { name: 'Laravel', tier: 'A' },
      { name: 'Three.js', tier: 'B' },
      {
        name: 'GSAP',
        tier: 'B',
      },
    ],
  },
  {
    title: 'Backend & Architecture',
    items: [
      { name: 'Node.js', tier: 'S' },
      { name: 'Express', tier: 'S' },
      { name: 'REST APIs', tier: 'S' },
      { name: 'Server Routing', tier: 'S' },
      {
        name: 'Modular Architecture',
        tier: 'B',
      },
    ],
  },
  {
    title: 'Databases & ORM',
    items: [
      { name: 'Prisma', tier: 'S' },
      { name: 'MySQL', tier: 'S' },
      {
        name: 'PostgreSQL',
        tier: 'A',
      },
      { name: 'MongoDB', tier: 'A' },
    ],
  },
  {
    title: 'Tooling & Workflow',
    items: [
      { name: 'Git', tier: 'S' },
      { name: 'GitHub', tier: 'S' },
      { name: 'Vite', tier: 'S' },
      { name: 'Postman', tier: 'S' },
      { name: 'Docker', tier: 'A' },
    ],
  },
  {
    title: 'Digital Design Suite',
    items: [
      {
        name: 'Photoshop',
        tier: 'S',
      },
      {
        name: 'After Effects',
        tier: 'S',
      },
    ],
  },
] as const

export const email = 'edisonmacaraegmalasan@gmail.com'

export const socials = [
  {
    label: 'GitHub',
    url: 'https://github.com/edisonmalasan',
  },
  {
    label: 'LinkedIn',
    url: 'https://linkedin.com/in/edisonmalasan',
  },
  {
    label: 'Facebook',
    url: 'https://facebook.com/edison.malasan',
  },
]

export const embeds = {
  resume: { title: 'Edison Malasan — Resume', url: 'https://flowcv.com/resume/16j0i4s20nan' },
  booking: {
    title: 'Book an appointment',
    url: 'https://calendar.google.com/calendar/appointments/schedules/AcZssZ3YPc5aagKrp6Fgrpb6S8-U31Bpo10DSuIlXV0abBqEVXHFdcQ-I1d4nhEVIP0Z8pfeZAPXKDou?gv=true',
  },
}
