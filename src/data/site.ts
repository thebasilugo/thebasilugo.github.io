// Edit this file for identity, links and contact. Commented-out lines are hidden.
export const site = {
  name: 'Basil Ugochukwu',
  url: 'https://thebasilugo.vercel.app',
  email: 'basilugo2@gmail.com',
  title: 'Basil Ugochukwu | Technologist and creative',
  description: 'Basil Ugochukwu is a multidisciplinary technologist and creative in Lagos: cloud and security infrastructure, software engineering, writing, acting and storytelling.',
  formEndpoint: import.meta.env.PUBLIC_FORM_ENDPOINT ?? '',
};

export const socials = [
  { label: 'GitHub', href: 'https://github.com/thebasilugo' },
  { label: 'LinkedIn', href: 'https://linkedin.com/in/thebasilugo' },
  { label: 'Instagram', href: 'https://instagram.com/thebasilugo' },
  { label: 'TikTok', href: 'https://tiktok.com/@thebasilug0' },
  // { label: 'X', href: 'https://x.com/thebasilugo' }, // under construction
  // Acting profiles worth creating, then add the URL and uncomment:
  // { label: 'IMDb', href: '' },              // credits, even for short films
  // { label: 'Backstage', href: '' },         // profile and casting calls
  // { label: 'Casting Networks', href: '' },
  // { label: 'Mandy', href: '' },             // screen and stage jobs
  // { label: 'Showreel', href: '' },          // Vimeo or YouTube
];

export const nav = ['Home', 'Experience', 'Selected Work', 'Writing', 'About', 'Contact'];

export const now = {
  role: 'Graduate Trainee, Cloud and Security Infrastructure at Snapnet',
  location: 'Lagos, Nigeria',
  learning: 'Google Cybersecurity Professional Certificate and Meta Front-End Developer Professional Certificate (both in progress).',
};

// Add new roles at the top. tools is optional.
export const experience: { org: string; role: string; period: string; text: string; tools?: string[] }[] = [
  { org: 'Snapnet Limited', role: 'Graduate Trainee, Cloud and Security Infrastructure', period: 'Aug 2026 to present',
    text: 'Selected into the Cloud Security and Infrastructure graduate trainee programme. Practical exposure to enterprise security operations and infrastructure.', tools: ['SIEM', 'EDR', 'Vulnerability assessment', 'Infrastructure'] },
  { org: 'Eduteller', role: 'Research and Policy Analyst', period: 'Sep 2025 to present',
    text: 'Ran 40+ interviews with students, teachers and parents on barriers to digital adoption, and ran engagement sessions supporting AI-driven education work.' },
  { org: 'Freelance', role: 'Frontend-focused Full Stack Developer', period: 'Jan 2025 to present',
    text: 'Built and deployed web applications for RivergateOnyx, NMTA, WRAHP and others, managing each from requirements to deployment and maintenance.', tools: ['React', 'Next.js', 'Firebase', 'Supabase', 'Tailwind CSS'] },
  { org: 'Bet Sefer Schools', role: 'IT Support Specialist', period: 'Sep 2025 to Jul 2026',
    text: 'First-line support for staff and students: software, hardware and connectivity issues, device maintenance and day-to-day school technology.' },
  { org: 'Olivet Bible Church', role: 'Creative Media Manager (volunteer)', period: 'Aug 2024 to present',
    text: 'Digital content, media campaigns and creative direction for church communications.' },
  { org: 'Bet Sefer Schools', role: 'Web Developer and Programming Tutor', period: 'Mar 2023 to Aug 2025',
    text: 'Improved the school portal and taught HTML, CSS, JavaScript and programming fundamentals.' },
  { org: 'Summer School Programme', role: 'Mathematics and Quantitative Reasoning Instructor', period: 'Seasonal',
    text: 'Taught mathematics and quantitative reasoning.' },
  { org: 'Nigerian Ports Authority', role: 'IT Intern', period: 'Apr 2022 to Sep 2022',
    text: 'Technical support, internal systems improvement and security-focused initiatives.' },
];

export const research: { title: string; meta: string; text: string; href?: string }[] = [
  { title: 'Optimised cyberattack detection with a hybrid CNN-MLP', meta: 'Undergraduate research, Landmark University',
    text: 'Combined a hybrid CNN-MLP model with LDA and exhaustive feature selection, reaching 95% detection accuracy.', href: '/work/cyber-attack-detection/' },
  // TODO: add the paper title, venue, year and DOI as `title` and `href`.
  { title: 'IEEE publication, co-author', meta: 'Machine-learning-based intrusion detection', text: 'Research on machine-learning-based intrusion detection systems, published through IEEE.' },
];

// Add articles at the top. href points to the original (LinkedIn, Medium, etc).
export const writing: { title: string; meta: string; text?: string; href: string }[] = [
  // { title: 'Article title', meta: 'LinkedIn, Mar 2026', text: 'One line on what it covers.', href: 'https://...' },
];

export const education = [
  { degree: 'B.Sc. Computer Science', school: 'Landmark University, Kwara', detail: 'GPA 4.07/5.00. Final project: Cyber Attack Detection System. Press Group Leader and Media Secretary, Convocation Committee.' },
];
export const certifications = [
  { name: 'National Youth Service Corps (NYSC)', status: 'Completed' },
  { name: 'CEADER Leadership Cohort Program', status: 'Certified' },
  { name: 'Meta Front-End Developer Professional Certificate', status: 'In progress' },
  { name: 'Google Cybersecurity Professional Certificate', status: 'In progress' },
];
export const skills = [
  { area: 'Software', items: 'JavaScript, TypeScript, React, Next.js, Vite, Node.js, Express, Firebase, Supabase, MongoDB, REST APIs, HTML, CSS, Tailwind CSS' },
  { area: 'Cloud and security', items: 'Cloud fundamentals, infrastructure support, identity and access concepts, network and security fundamentals' },
  { area: 'Testing', items: 'Manual, functional, regression, smoke and cross-browser testing; bug reporting' },
  { area: 'Research', items: 'Interview design, data collection, policy research, requirements gathering' },
];

// "Beyond technology" in About. Add acting credits to `screen` above and they list under Acting.
export const beyond = [
  { title: 'Creative direction', text: 'Creative Media Manager at Olivet Bible Church since August 2024 (volunteer), and Press Group Leader and Media Secretary of the Convocation Committee at Landmark University.' },
  { title: 'Storytelling', text: 'Telling stories is part of how I work, whether in writing, on screen or on stage.' },
];

// Acting credits. Add items and an Acting list appears in About. Empty means nothing is shown.
// type: 'film' | 'monologue' | 'showreel' | 'headshot'
export const screen: { type: string; title: string; year?: string; href?: string }[] = [
  // { type: 'showreel', title: 'Showreel', year: '2026', href: 'https://vimeo.com/...' },
];
