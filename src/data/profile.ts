export const profile = {
  name: 'Juan Esteban Franco Estacio',
  role: 'Mobile & Frontend Engineer',
  description: 'I build mobile and web apps with React Native and TypeScript. At MYC Solutions, I develop features for Blu Personas, a mobile banking app with over 300,000 active users.',
  location: 'Cali, Colombia · UTC−5',
  email: 'xxxestebanfrancoxxx@gmail.com',
  github: 'https://github.com/Juanfran24',
  linkedin: 'https://www.linkedin.com/in/juanfran24/',
  cv: '/cv/Profile-linkedin.pdf',
} as const;

export const experience = [
  { company: 'MYC Solutions', role: 'React Native Developer', period: 'Aug 2025 — Present', details: 'I build React Native and TypeScript features for Diners Club Ecuador’s Blu Personas on a hexagonal architecture and contribute to a shared mobile and web services library. I work with QA to verify banking flows and maintain at least 80% coverage on new code.' },
  { company: 'GSE', role: 'React Developer', period: 'Jun 2023 — Aug 2025', details: 'I built dynamic forms with React, Material UI and Redux Toolkit, improved existing interfaces, and verified releases with Jest and Testing Library.' },
  { company: 'igloolab / Mazdi', role: 'Web Developer', period: 'Mar 2023 — Jun 2023', details: 'I supported a Next.js platform and automated reporting so the team could track metrics in Looker Studio without preparing reports by hand.' },
  { company: 'igloolab', role: 'Trainee Developer', period: 'Jun 2022 — Mar 2023', details: 'I built sign-in, navigation and screens for a React Native learning app and contributed reusable components documented in Storybook.' },
  { company: 'wehehe', role: 'Web Developer', period: 'Aug 2022 — Dec 2022', details: 'I delivered a donation platform MVP in five months, from the React and TypeScript client to the Strapi and PostgreSQL backend.' },
];

export const toolkit = [
  { title: 'Mobile', technologies: ['React Native', 'TypeScript', 'Redux Toolkit', 'TanStack Query'] },
  { title: 'Front-end', technologies: ['React', 'Next.js', 'Material UI', 'REST APIs', 'Node.js'] },
  { title: 'Quality & delivery', technologies: ['Jest', 'Testing Library', 'Sonar', 'Azure DevOps'] },
];

export const education = [
  'Systems Engineering · Universidad Santiago de Cali · Expected 2028',
  'Information Systems Technology · Universidad del Valle · 2023',
  'Web Development · Misión TIC · 2021',
  'Systems Technician · SENA · 2018',
];

export const certifications = [
  'EF SET English Certificate · B2 (56/100)',
  'Microsoft Applied Skills · Generate reports with AI research agents',
  'React Basics',
  'Artificial Intelligence and Cybersecurity Essentials',
  'AI Foundations',
];
