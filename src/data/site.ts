export type SocialIcon = 'github' | 'linkedin' | 'scholar' | 'youtube';

export const site = {
  name: 'Shubham S. Kumbhar',
  firstName: 'Shubham',
  role: 'Robotics Ph.D. Candidate',
  affiliation: 'University of Delaware',
  lab: 'Human-Oriented Robotics and Control (HORC) Lab',
  labUrl: 'https://sites.udel.edu/horclab/',
  advisor: 'Dr. Panagiotis Artemiadis',
  advisorUrl: 'https://me.udel.edu/faculty/panagiotis-artemiadis/',
  email: 'shubhamk@udel.edu',
  altEmail: 'kshubh1999@gmail.com',
  phone: '+1 (302) 553-4922',
  phoneHref: 'tel:+13025534922',
  location: 'Newark, Delaware, USA',
  description:
    'Shubham S. Kumbhar is a robotics Ph.D. candidate at the University of Delaware working on physical human–humanoid collaboration, MPC-QP control, vision-language perception, and reinforcement learning for legged robots.',
  url: 'https://shubhamsk1999.github.io',
  // Preview mode adds noindex/nofollow to every page and disallows crawling.
  // Set to false and update public/robots.txt when the site is ready to be public.
  preview: true,
  resume: '/resume/Shubham_Kumbhar_Resume_2026.pdf',
  horcYoutube: 'https://www.youtube.com/@horcasu4198',
  socials: [
    {
      label: 'GitHub',
      href: 'https://github.com/shubhamsk1999',
      icon: 'github' as SocialIcon,
      handle: '@shubhamsk1999',
    },
    {
      label: 'LinkedIn',
      href: 'https://www.linkedin.com/in/shubhamkumbhar99/',
      icon: 'linkedin' as SocialIcon,
      handle: 'in/shubhamkumbhar99',
    },
    {
      label: 'Google Scholar',
      href: 'https://scholar.google.com/citations?hl=en&user=V06RVZ8AAAAJ',
      icon: 'scholar' as SocialIcon,
      handle: 'Citation profile',
    },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Leadership', href: '/leadership/' },
    { label: 'Contact', href: '/contact/' },
  ],
  researchInterests: [
    'Robot Locomotion',
    'Legged Robots',
    'Model Predictive Control',
    'Optimal Control',
    'Quadratic Programs',
    'Reinforcement Learning',
    'Dynamics and Control',
    'Physical Human–Humanoid Collaboration',
    'Space Robotics',
  ],
};

export type Site = typeof site;
