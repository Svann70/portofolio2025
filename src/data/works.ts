export type WorkCategory = 'web' | 'uiux' | 'design';

export interface OptimizedAsset {
  width: number;
  height: number;
  svg?: string;
  avif?: string;
  webp?: string;
  fallback: string;
  thumbWidth?: number;
  thumbAvif?: string;
  thumbWebp?: string;
}

export interface ProjectFlow {
  context: string;
  objective: string;
  execution: string;
  outcome: string;
}

export interface Work {
  id: string;
  title: string;
  category: WorkCategory;
  role: string;
  period: string;
  highlight?: string;
  description: string;
  image: OptimizedAsset;
  tags: string[];
  featured?: boolean;
  sourceUrl?: string;
  projectUrl?: string;
  flow: ProjectFlow;
}

export const categories: Array<{ id: 'featured' | '' | WorkCategory; label: string }> = [
  { id: 'featured', label: 'Highlights' },
  { id: '', label: 'All' },
  { id: 'web', label: 'Web/App' },
  { id: 'uiux', label: 'UI/UX' },
  { id: 'design', label: 'Design' },
];

export const profileImage: OptimizedAsset = {
  width: 384,
  height: 513,
  avif: '/images/fotoprofil.avif',
  webp: '/images/fotoprofil.webp',
  fallback: '/images/fotoprofil.jpg',
};

const assets: Record<string, OptimizedAsset> = {
  tokengateway: {
    width: 1280,
    height: 800,
    avif: '/images/tokengateway.avif',
    webp: '/images/tokengateway.webp',
    fallback: '/images/tokengateway.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/tokengateway-640.avif',
    thumbWebp: '/images/tokengateway-640.webp',
  },
  flashlingo: {
    width: 1280,
    height: 800,
    avif: '/images/flashlingo.avif',
    webp: '/images/flashlingo.webp',
    fallback: '/images/flashlingo.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/flashlingo-640.avif',
    thumbWebp: '/images/flashlingo-640.webp',
  },
  satucakrawala: {
    width: 1200,
    height: 750,
    svg: '/images/satucakrawala.svg',
    fallback: '/images/satucakrawala.svg',
  },
  silatipe: {
    width: 1280,
    height: 697,
    avif: '/images/silatipe.avif',
    webp: '/images/silatipe.webp',
    fallback: '/images/silatipe.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/silatipe-640.avif',
    thumbWebp: '/images/silatipe-640.webp',
  },
  penduduk: {
    width: 430,
    height: 932,
    avif: '/images/penduduk.avif',
    webp: '/images/penduduk.webp',
    fallback: '/images/penduduk.jpg',
  },
  peminjam: {
    width: 1280,
    height: 1280,
    avif: '/images/peminjam.avif',
    webp: '/images/peminjam.webp',
    fallback: '/images/peminjam.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/peminjam-640.avif',
    thumbWebp: '/images/peminjam-640.webp',
  },
  ecolingo: {
    width: 428,
    height: 926,
    avif: '/images/ecolingo.avif',
    webp: '/images/ecolingo.webp',
    fallback: '/images/ecolingo.jpg',
  },
  toiletku: {
    width: 393,
    height: 852,
    avif: '/images/toiletku.avif',
    webp: '/images/toiletku.webp',
    fallback: '/images/toiletku.jpg',
  },
  path: {
    width: 390,
    height: 848,
    avif: '/images/path.avif',
    webp: '/images/path.webp',
    fallback: '/images/path.jpg',
  },
  form: {
    width: 732,
    height: 925,
    avif: '/images/form.avif',
    webp: '/images/form.webp',
    fallback: '/images/form.jpg',
  },
  othello: {
    width: 1280,
    height: 673,
    avif: '/images/othello.avif',
    webp: '/images/othello.webp',
    fallback: '/images/othello.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/othello-640.avif',
    thumbWebp: '/images/othello-640.webp',
  },
  fisika: {
    width: 1280,
    height: 696,
    avif: '/images/fisika.avif',
    webp: '/images/fisika.webp',
    fallback: '/images/fisika.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/fisika-640.avif',
    thumbWebp: '/images/fisika-640.webp',
  },
  belajar1: {
    width: 960,
    height: 1256,
    avif: '/images/belajar1.avif',
    webp: '/images/belajar1.webp',
    fallback: '/images/belajar1.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/belajar1-640.avif',
    thumbWebp: '/images/belajar1-640.webp',
  },
  lamineYamal: {
    width: 1100,
    height: 880,
    avif: '/images/lamine-yamal.avif',
    webp: '/images/lamine-yamal.webp',
    fallback: '/images/lamine-yamal.jpg',
    thumbWidth: 640,
    thumbAvif: '/images/lamine-yamal-640.avif',
    thumbWebp: '/images/lamine-yamal-640.webp',
  },
};

export const works: Work[] = [
  {
    id: '0a',
    title: 'chat.tokengateway.dev',
    category: 'web',
    role: 'Co-Founder, Full-Stack Developer & Marketing Content',
    period: 'Jan 2026 - Present',
    highlight: 'Live Product',
    featured: true,
    description:
      'Consumer AI chat web platform and unified API gateway built with Next.js, Go Chi router, SSE streaming, and a point-based wallet.',
    image: assets.tokengateway,
    tags: ['Next.js', 'Go', 'SSE', 'Product'],
    projectUrl: 'https://tokengateway.dev',
    flow: {
      context:
        'With two partners, I co-founded TokenGateway as a joint venture to give developers and everyday users direct access to multiple AI models through one OpenAI-compatible gateway and chat interface without fixed monthly subscriptions.',
      objective:
        'Build the consumer web app (chat.tokengateway.dev) and landing experience with low-latency streamed replies, point-based wallet accounting, and practical onboarding guides.',
      execution:
        'I built the frontend with Next.js and engineered a Go backend using the Chi router and a Server-Sent Events (SSE) reverse proxy for live streaming responses and wallet point tracking. For daily feature work and production debugging, I paired my coding workflow with Hermes Agent and authored API breakdowns across 7 supported providers.',
      outcome:
        'Launched TokenGateway in production with real-time SSE streaming, unified API routing across 7 model providers, active point-wallet billing, and user-facing API documentation.',
    },
  },
  {
    id: '0b',
    title: 'FlashLingo',
    category: 'web',
    role: 'Mobile Application Developer (AUS 2026 at NUS)',
    period: 'Aug 2026 - Present',
    highlight: 'International Grant · AUS 2026 NUS',
    featured: true,
    description:
      'Offline-first mobile language learning app initiated under the Airlangga Undergraduate Summer (AUS) 2026 program at NUS with local database storage and spaced repetition.',
    image: assets.flashlingo,
    tags: ['Offline-First', 'Mobile', 'Local DB', 'UX'],
    flow: {
      context:
        'Initiated under the international grant-backed Airlangga Undergraduate Summer (AUS) 2026 program at the National University of Singapore (NUS), FlashLingo needed to let learners review vocabulary and complete level quizzes even without an active internet connection.',
      objective:
        'Architect offline-first local storage, implement spaced repetition and star progression tracking, and translate Figma designs into responsive mobile screens for low-to-mid-range phones.',
      execution:
        'I engineered an embedded relational database schema and local state layer storing user progression, level unlocks, interactive quizzes, and spaced repetition intervals with zero network latency. I then implemented the Figma level grid (Greetings, Colours, Numbers, Body & Face, School, Clothes) with on-device asset caching and memory-efficient rendering.',
      outcome:
        'Delivered a responsive offline-first mobile app running instant local queries, reliable star and score persistence, and fluid UI transitions across constrained devices.',
    },
  },
  {
    id: '0c',
    title: 'Satu Cakrawala',
    category: 'uiux',
    role: 'Product Designer',
    period: 'May 2026 - Sep 2026',
    highlight: 'Academic Platform',
    featured: true,
    description:
      'End-to-end product design for an internal academic scheduling platform handling university timetables, room assignments, and lecturer allocations.',
    image: assets.satucakrawala,
    tags: ['Figma', 'Product Design', 'Prototyping', 'UX Research'],
    flow: {
      context:
        'Academic coordinators managing Satu Cakrawala timetables, room slots, and lecturer allocations dealt with interlocking scheduling constraints that static mockups could not test realistically.',
      objective:
        'Lead UX research, interface strategy, and stakeholder validation of scheduling rules ahead of final engineering build-out.',
      execution:
        'I mapped scheduling bottlenecks and core allocation flows, then used generative AI coding tools to build interactive, code-based prototypes ahead of production engineering. I walked academic stakeholders through end-to-end timetable scenarios during usability testing sessions to catch edge cases early.',
      outcome:
        'Converted validated prototype feedback into structured engineering handoff specifications, resolving constraint ambiguities before production coding began.',
    },
  },
  {
    id: '0d',
    title: 'SILATIPE Website Redesign',
    category: 'uiux',
    role: 'UI/UX Designer Intern (PPKD Jakarta Selatan)',
    period: 'Mar 2026 - Aug 2026',
    highlight: 'Government Internship',
    featured: true,
    description:
      'Redesign of the SILATIPE public vocational training portal at PPKD Jakarta Selatan with clearer trainee journeys and a reusable Figma design system.',
    image: assets.silatipe,
    tags: ['Figma', 'Redesign', 'Wireframes', 'Design System'],
    flow: {
      context:
        'During my UI/UX Design internship at PPKD Jakarta Selatan, prospective trainees, alumni, and partner companies using SILATIPE faced dense layouts and fragmented entry points across training and job placement modules.',
      objective:
        'Redesign core user flows, simplify site navigation hierarchies, and standardize visual components across high-fidelity screens.',
      execution:
        'I evaluated layout structure through wireframing, separated clear entry pathways for Peserta Pelatihan (LMS & Pelatihan), Alumni, and Mitra Perusahaan alongside quick links to Self Learning, Bursa Kerja, and Kerjapedia, and created a Figma design library covering reusable UI components, typography, and spacing rules.',
      outcome:
        'Delivered a complete high-fidelity Figma redesign and standardized component library improving navigation clarity across PPKD Jakarta Selatan service modules.',
    },
  },
  {
    id: '2',
    title: 'PenDuduk App UI',
    category: 'uiux',
    role: 'UI/UX Designer',
    period: 'Nov 2025',
    highlight: 'Best Collaboration Award',
    featured: true,
    description:
      'UI/UX design for PenDuduk, helping commuters find accessible parklet rest areas at bus stops and train stations. Best Collaboration Project, Ekonomi Kreatif Design Festival 2025.',
    image: assets.penduduk,
    tags: ['Figma', 'Prototyping', 'User Research'],
    projectUrl:
      'https://www.figma.com/proto/ZoePSnuT2KB25jErA829Wo/PenDuduk?node-id=623-3142&p=f&t=z4Yz2fimmUOGEbg7-1&scaling=scale-down&content-scaling=fixed&page-id=12%3A4&starting-point-node-id=1007%3A6978',
    flow: {
      context:
        'For the Ekonomi Kreatif Design Festival 2025, our multidisciplinary team created PenDuduk to bring accessible parklet rest stations to commuters waiting near Jakarta bus stops and train stations.',
      objective:
        'Design the mobile companion experience so commuters can locate nearby parklets, view air quality and weather context, scan in, and track walking trips.',
      execution:
        'Collaborating with Mr. Deden Fatuhrahman and fellow UI/UX designers and developers, I crafted user flows, wireframes, and high-fidelity Figma prototypes displaying nearby parklet availability (10 Parklet), daily weather forecasts, Check-in and Berburu actions, and trip history, iterating through usability reviews.',
      outcome:
        'Won the Best Collaboration Project award at Ekonomi Kreatif Design Festival 2025 with an interactive Figma prototype and physical exhibition booth.',
    },
  },
  {
    id: '3',
    title: 'Library Book Borrowing System',
    category: 'web',
    role: 'Full-Stack Web Developer',
    period: '2024',
    description:
      'Database-driven web application built with PHP and MySQL to manage book catalog inventory, borrowing submissions, and return records.',
    image: assets.peminjam,
    tags: ['PHP', 'MySQL', 'HTML', 'CSS'],
    flow: {
      context:
        'Manual book lending logs make it hard to track remaining stock counts per title and verify active borrowing history accurately.',
      objective:
        'Build a lightweight relational database web app covering catalog browsing, borrowing forms, and return tracking.',
      execution:
        'I designed MySQL tables for books and loan transactions, then built PHP server-rendered views connecting three workflows: Daftar Buku (inventory table with live stock quantities and Pinjam actions), Form Peminjaman Buku, and Riwayat Peminjaman & Pengembalian.',
      outcome:
        'Delivered a working CRUD library management system that keeps available book quantities synchronized across every borrow and return record.',
    },
  },
  {
    id: '4',
    title: 'Ecolingo App UI/UX Prototype',
    category: 'uiux',
    role: 'UI/UX Designer',
    period: '2025',
    description:
      'UI/UX prototype for an environmental learning application using level progression maps, star mastery indicators, and community navigation.',
    image: assets.ecolingo,
    tags: ['Figma', 'UI Design', 'Interaction', 'Education App'],
    projectUrl:
      'https://www.figma.com/proto/GG3dOCwVhJSzDxKDT9XpuQ/Ecolingo?node-id=38-2612&p=f&t=373076ujDscyI31x-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=12%3A75',
    flow: {
      context:
        'Environmental literacy materials often feel like static reading lists, which makes daily study less engaging for mobile learners.',
      objective:
        'Design an interactive Figma mobile prototype that frames environmental lessons as an approachable visual progression path.',
      execution:
        'I built a winding path-based home interface in Figma with numbered lesson checkpoints, three-star completion markers, a prominent Start Learning action, and a four-tab bar covering Home, Learning, Community, and Profile.',
      outcome:
        'Produced a clickable Figma prototype demonstrating gamified lesson progression and clear mobile visual hierarchy.',
    },
  },
  {
    id: '5',
    title: 'Toiletku App UI/UX Prototype',
    category: 'uiux',
    role: 'UI/UX Designer',
    period: '2025',
    description:
      'Location-based mobile UI/UX prototype helping city travelers locate nearby public toilets and inspect local context.',
    image: assets.toiletku,
    tags: ['Figma', 'UI/UX', 'Mobile Design'],
    projectUrl:
      'https://www.figma.com/proto/dQ94LreZEXP6IoJIjlQFjQ/Untitled?node-id=14-3&t=qyp0O4xq0OdXSgEB-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=7%3A2',
    flow: {
      context:
        'Commuters traveling through dense city streets often need to locate clean, accessible public toilets quickly without digging through multi-step menus.',
      objective:
        'Prototype a map-first mobile app centered on quick spatial orientation and direct access to nearby facility details.',
      execution:
        'In Figma, I designed a full-screen neighborhood map workspace paired with a compass recenter button, ambient temperature readout, a "Toilet Umum Ku" summary card, and a three-tab navigation bar.',
      outcome:
        'Completed an interactive mobile prototype prioritizing immediate map readability and one-tap location discovery.',
    },
  },
  {
    id: '6',
    title: 'Path App UI/UX Prototype',
    category: 'uiux',
    role: 'UI/UX Designer (Jual Beli Musang Team)',
    period: 'Sep 2025 - Nov 2025',
    highlight: '2nd Place · Cakrawala Arena',
    featured: true,
    description:
      'AI-assisted career guidance and structured learning path prototype. 2nd Place at UI/UX Competition Cakrawala Arena 2025.',
    image: assets.path,
    tags: ['Figma', 'Prototyping', 'Education App'],
    projectUrl:
      'https://www.figma.com/proto/bNpjBBjmJbx4MOSC5wQMwS/UI-UX-Jual-Beli-Musang?node-id=115-169&p=f&t=GDnA6mn06kAexjb1-1&scaling=min-zoom&content-scaling=fixed&page-id=107%3A242&starting-point-node-id=123%3A27',
    flow: {
      context:
        'Students exploring future career directions often struggle to connect day-to-day learning modules with clear skill milestones.',
      objective:
        'Design an AI-assisted career guidance and learning path prototype for the Cakrawala Arena UI/UX Competition within a two-month team sprint.',
      execution:
        'Working with the Jual Beli Musang team, I analyzed student needs, translated requirements into functional UI screens, and built high-fidelity Figma prototypes featuring module completion progress, daily streaks, achievement badges, and structured learning paths validated through peer usability testing.',
      outcome:
        'Secured 2nd Place in the Cakrawala Arena UI/UX Competition (2025) with a tested, competition-ready Figma prototype.',
    },
  },
  {
    id: '7',
    title: 'Simple Data Input Form',
    category: 'web',
    role: 'Web Developer',
    period: '2025',
    description:
      'Foundational HTML biodata entry form practicing semantic field grouping, radio options, and native submit/reset actions.',
    image: assets.form,
    tags: ['HTML'],
    flow: {
      context:
        'Early in my web development coursework, I needed direct practice structuring multi-field personal biodata inputs using pure HTML controls.',
      objective:
        'Build a clean browser entry form capturing full name, birth place and date, address, gender selection, and occupation with Submit and Reset actions.',
      execution:
        'I wrote semantic HTML form markup pairing text fields, mutually exclusive Laki-laki and Perempuan radio controls, and native Submit/Reset buttons verified in the browser via Replit.',
      outcome:
        'Shipped a functional client-side biodata form that reinforced foundational HTML form layout and control behavior.',
    },
  },
  {
    id: '9',
    title: 'Othello Board Game AI',
    category: 'web',
    role: 'Full-Stack & Game Logic Developer',
    period: '2025',
    description:
      'Browser strategy board game with an AI opponent built using Minimax search and Fuzzy Logic alongside local two-player mode.',
    image: assets.othello,
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Typescript', 'Python'],
    projectUrl: 'https://othelloaigame.vercel.app',
    flow: {
      context:
        'After building board game mechanics in Python, I wanted players to challenge a strategic AI opponent directly in the browser without local setup.',
      objective:
        'Implement legal move calculation, disc-flipping rules, an AI decision engine, and a playable web interface supporting vs-AI and local two-player matches.',
      execution:
        'I prototyped the AI evaluation engine using Minimax search paired with Fuzzy Logic heuristics, then developed the interactive web client with React, TypeScript, and Vite supporting mode selection (vs AI or 2 Players), disc color choice (Black or White), and Easy/Medium difficulty levels.',
      outcome:
        'Deployed the live browser game to Vercel at othelloaigame.vercel.app for interactive solo and local play.',
    },
  },
  {
    id: '10',
    title: 'Interactive Physics Exhibition Website',
    category: 'web',
    role: 'Frontend Developer & UI Designer',
    period: '2025',
    description:
      'Interactive educational website built for a physics exhibition introducing Einstein postulates and Lorentz transformations.',
    image: assets.fisika,
    tags: ['HTML', 'CSS', 'JavaScript', 'React', 'Vite', 'Typescript'],
    projectUrl: 'https://fisikapostulat.vercel.app',
    flow: {
      context:
        'During a school physics exhibition on special relativity, static printed boards made concepts like Einstein postulates and time dilation difficult for visitors to explore interactively.',
      objective:
        'Create a booth-friendly web experience guiding students through relativity materials, team credits, and interactive explanations.',
      execution:
        'I designed and implemented a pixel-styled React, TypeScript, and Vite web application with clear entry actions (Mulai, Materi, Kelompok, and Tentang) structured around Einstein postulates.',
      outcome:
        'Published the live exhibition companion at fisikapostulat.vercel.app for students and showcase visitors.',
    },
  },
  {
    id: '11',
    title: 'Sport Poster MU vs City',
    category: 'design',
    role: 'Graphic Designer',
    period: 'Jan 2026',
    description:
      'Matchday poster composition for Manchester United vs Manchester City built in Adobe Photoshop with layered cutouts and typography.',
    image: assets.belajar1,
    tags: ['Adobe Photoshop'],
    projectUrl:
      'https://www.instagram.com/p/DTxpwmQk2o7/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    flow: {
      context:
        'I wanted to sharpen my sports graphic design skills by turning a Manchester derby 2-0 match theme into a print-inspired poster.',
      objective:
        'Blend three player cutouts across both clubs, diagonal color panels, and bold match score typography into one cohesive composition.',
      execution:
        'In Adobe Photoshop, I masked and color-graded the player portraits, split the canvas diagonally between red and teal textured backdrops, and layered angled "MU VS CITY" and "2 - 0" lettering behind and across the foreground player with balanced drop shadows.',
      outcome:
        'Published the finished poster on Instagram while practicing cleaner cutout masking, texture blending, and depth typography.',
    },
  },
  {
    id: '12',
    title: 'Sport Poster Lamine Yamal',
    category: 'design',
    role: 'Graphic Designer',
    period: 'Jan 2026',
    description:
      'Duotone editorial football poster spotlighting Lamine Yamal using layered background silhouettes and masked headline typography.',
    image: assets.lamineYamal,
    tags: ['Adobe Photoshop'],
    projectUrl:
      'https://www.instagram.com/p/DTzU6N0E2HK/?utm_source=ig_web_copy_link&igsh=MzRlODBiNWFlZA==',
    flow: {
      context:
        'Building on my derby poster practice, I wanted to compose a single-player tribute poster with tighter subject-typography depth and duotone framing.',
      objective:
        'Combine a rear-view subject portrait, subtle action silhouettes, and bold display lettering across a split blue-and-red backdrop.',
      execution:
        'In Adobe Photoshop, I blended low-opacity action poses into a diagonal duotone background, layered the main player cutout across the "LAMINE YAMAL" wordmark, and masked an accent color inversion where his arm overlaps the text.',
      outcome:
        'Published the final design on Instagram, demonstrating cleaner layer masking and cohesive duotone color grading.',
    },
  },
];
