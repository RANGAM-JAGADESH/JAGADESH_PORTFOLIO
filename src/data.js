/* ════════════════════════════════════════════════════════════
   Everything you see on the site lives here. Edit freely.
   Colours & fonts: top of src/styles/global.css
   Photos: public/img  (faces = round avatar, photos = polaroids & photo
   stack, stickers = cut-out frames with a white sticker border)
   ════════════════════════════════════════════════════════════ */

export const profile = {
  name: 'Jagadesh',
  full: 'Rangam Jagadesh',
  brand: 'Rangam Jagadesh', // name shown next to the logo
  role: 'Software Engineer & GenAI learner',
  location: 'Andhra Pradesh, India',
  email: 'jashu9392@gmail.com',
  intro: 'I build reliable backend systems in Python, from a Raft-based distributed database to a multi-agent AI travel planner, and I’m learning Generative AI.',
  github: 'https://github.com/RANGAM-JAGADESH',
  linkedin: 'https://www.linkedin.com/in/rangam-jagadesh-b88b42358',
  resume: '', // optional: put 'resume.pdf' in /public (use a copy WITHOUT your phone number)
  loaderPhoto: 'img/faces/p09.jpg', // round photo on the loading screen
  walkerPhoto: 'img/faces/p08.jpg', // round photo that travels along the story road
}

/*
  Project cards. `flow` is the little architecture sketch on each card.
  `repo` and `live` are optional: a button only shows when a link is set.
*/
export const projects = [
  {
    title: 'Distributed Key-Value Store',
    tag: 'Distributed systems',
    flow: ['Leader election', 'Log replication', 'Commit', 'Snapshot'],
    text: 'A distributed key-value database that uses the Raft consensus algorithm for reliable replication, with leader election, fault-tolerant recovery and a real-time cluster dashboard.',
    tech: ['Python', 'FastAPI', 'Raft Consensus'],
    repo: 'https://github.com/RANGAM-JAGADESH/distributed-kv-store',
    live: 'https://distributed-kv-store-d45x.onrender.com',
    color: '#FFE5D9',
  },
  {
    title: 'MyRedis Clone',
    tag: 'Databases',
    flow: ['Client', 'Server', 'Shards · Replicas', 'DataStore'],
    text: 'An in-memory, Redis-inspired database built from first principles, with sharding, replication, transactions and leader election.',
    tech: ['Python', 'Redis concepts'],
    repo: 'https://github.com/RANGAM-JAGADESH/myredis-clone',
    live: 'https://myredis-dashboard.onrender.com',
    color: '#FFD9CC',
  },
  {
    title: 'SearchX',
    tag: 'Elasticsearch search engine',
    flow: ['Normalize query', 'Redis cache', 'Elasticsearch', 'PostgreSQL fallback'],
    text: 'A search backend powered by Elasticsearch, with Redis caching for faster queries, PostgreSQL for persistent storage, and Docker for consistent deployment.',
    tech: ['FastAPI', 'PostgreSQL', 'Redis', 'Docker', 'Elasticsearch'],
    repo: 'https://github.com/RANGAM-JAGADESH/SearchX-Elastic-Search',
    color: '#FFEDE5',
  },
  {
    title: 'SmartLB',
    tag: 'Load balancer',
    flow: ['Client', 'Gateway', 'Scheduler', 'Backends'],
    text: 'A Layer 7 HTTP load balancer in Python with Round Robin and four other scheduling algorithms, health monitoring, a circuit breaker and live metrics.',
    tech: ['Python', 'FastAPI', 'Docker'],
    repo: 'https://github.com/RANGAM-JAGADESH/SmartLB-Distributed-Load-Balancer',
    color: '#FFE5D9',
  },
  {
    title: 'TripMate AI',
    tag: 'GenAI · Multi-agent',
    flow: ['LangGraph', 'Flight agent', 'Hotel agent', 'Itinerary agent'],
    text: 'A multi-agent AI travel planner that uses LangGraph to coordinate Flight, Hotel and Itinerary agents, generating flight suggestions, hotel recommendations and day-by-day itineraries.',
    tech: ['Python', 'FastAPI', 'LangGraph', 'LangChain', 'Groq', 'PostgreSQL', 'Tavily', 'AviationStack'],
    live: 'https://tripmate-ai-a-multi-agent-travel-planner-q6c1.onrender.com',
    color: '#FFD9CC',
  },
  {
    title: 'Digital Me',
    tag: 'GenAI · RAG',
    flow: ['Question', 'Saved answer / RAG', 'Groq LLM', 'Avatar speaks'],
    text: 'An AI-powered, talking version of me that answers questions about my education, skills and projects using only my real documents, with a cartoon avatar that changes expression. Cloned voice and lip-sync are next.',
    tech: ['Next.js', 'FastAPI', 'Supabase', 'pgvector', 'Groq'],
    repo: 'https://github.com/RANGAM-JAGADESH/DIGITAL-ME',
    live: 'https://digital-me-phi.vercel.app',
    color: '#FFEDE5',
  },
  {
    title: 'School Management System',
    tag: 'Backend · Django',
    flow: ['React frontend', 'JWT auth', 'Django REST APIs', '13 Django apps'],
    text: 'A full-stack school management system built to learn how a backend really works internally: 13 Django apps, JWT authentication and 14 REST APIs tested in Postman, with a React frontend.',
    tech: ['Django', 'Django REST Framework', 'JWT', 'React', 'Postman'],
    color: '#FFE5D9',
  },
  {
    title: 'Ticket Booking System',
    tag: 'Desktop GUI',
    flow: ['Login', 'Shows', 'Book / cancel', 'Booking history'],
    text: 'A desktop ticket booking app built with Tkinter, Python’s built-in library for creating graphical user interfaces. Book and cancel tickets, check seat availability, search shows and view booking history.',
    tech: ['Python', 'Tkinter'],
    repo: 'https://github.com/RANGAM-JAGADESH/TICKET-BOOKING-REPRESENTATION-',
    color: '#FFD9CC',
  },
  {
    title: 'Frozenset Manipulation',
    tag: 'Python program',
    flow: ['frozenset', 'Convert to list', 'Edit', 'Back to frozenset'],
    text: 'A menu-driven Python program for changing a frozenset. Since a frozenset can’t be edited directly, it converts it to a list, makes the change, converts it back and keeps the data in a file.',
    tech: ['Python'],
    repo: 'https://github.com/RANGAM-JAGADESH/frozenset-manipulation-',
    color: '#FFEDE5',
  },
]

// quick stats under your intro
export const heroCounts = [
  { value: String(projects.length), label: 'projects built' },
  { value: '9.21', label: 'CGPA' },
]

export const about = {
  // a fanned stack of photos: click it to shuffle through all of them
  photos: [
    'img/photos/p06.jpg', 'img/photos/portrait-formal.jpg', 'img/photos/p08.jpg', 'img/photos/p09.jpg',
    'img/photos/p03.jpg', 'img/photos/p07.jpg', 'img/photos/p10.jpg', 'img/photos/p01.jpg',
    'img/photos/p02.jpg', 'img/photos/p04.jpg', 'img/photos/p05.jpg', 'img/photos/portrait-casual.jpg',
  ],

  // optional caption per photo (same order as photos); leave [] for no captions
  roles: [],
  paragraphs: [
    'I’m studying B.Tech in Computer Science & Engineering (Artificial Intelligence) at Vemu Institute of Technology.',
    'I like building reliable, scalable backend systems in Python with FastAPI and Django, and I’m interested in software testing, API testing and CI/CD practices.',
  ],
  stats: [
    { value: '9.21', label: 'CGPA · B.Tech CSE (AI)' },
    { value: String(projects.length), label: 'Projects built' },
    { value: '2', label: 'Internship & certification' },
    { value: '1', label: 'Generative AI workshop' },
  ],
}

// the "Explore me" page: opens your deployed Digital Me site
export const explore = {
  kicker: 'Digital Me',
  text: 'Meet the AI-powered, talking version of me. Ask it about my education, skills and projects and it answers using only my real documents, with an avatar that changes expression.',
  photo: 'img/photos/p07.jpg',
  photoAlt: 'Rangam Jagadesh smiling in a white shirt',
  caption: 'ask me anything',
  url: 'https://digital-me-phi.vercel.app/',
  button: 'Click to me',
}

// newest first
export const journey = [
  { year: '2024', title: 'B.Tech, CSE (Artificial Intelligence)', org: 'Vemu Institute of Technology', text: 'Lateral entry, 2024 – 2027 · CGPA 9.21.', photo: 'img/photos/p01.jpg' },
  { year: '2021', title: 'Diploma, Computer Science & Engineering', org: 'Priyadharshini Institute of Technology and Management', text: '2021 – 2024 · 85.94%.', photo: 'img/photos/p02.jpg' },
  { year: '2020', title: 'Tenth Standard', org: 'Boys Town (E.M) High School', text: '2020 – 2021 · 8.0 / 10.0.', photo: 'img/photos/p06.jpg' },
]

export const skills = [
  'Python', 'SQL', 'System Design', 'DSA', 'DBMS',
  'Django', 'Distributed Systems', 'FastAPI', 'REST APIs', 'SDLC',
  'Agile', 'Software Testing', 'CI/CD', 'Waterfall', 'Git',
  'GitHub Actions', 'Docker', 'GitHub', 'Postman', 'API Testing',
  'Redis', 'Elasticsearch', 'PostgreSQL', 'AI Workflows', 'Generative AI',
]

// [title, issuer, brand icon key from src/lib/brands.js (optional)]
export const certifications = [
  ['Machine Learning Using Python', 'Online Summer Internship Program', 'python'],
  ['Crash Course on Python', 'Google Certification', 'google'],
  ['Generative AI Workshop', 'How LLMs work · prompt engineering', ''],
]

// the hero shows one cut-out photo (from === to); add frames to make it turn
export const lookFrames = { from: 0, to: 0 }
export const contactSticker = 'img/stickers/lg/f001.webp'
