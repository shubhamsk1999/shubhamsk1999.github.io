export type SocialIcon = 'github' | 'linkedin' | 'scholar' | 'youtube';

export const site = {
  name: 'Shubham S. Kumbhar',
  firstName: 'Shubham',
  role: 'Robotics Ph.D. Candidate',
  affiliation: 'University of Delaware',
  lab: 'Human-Oriented Robotics and Control (HORC) Lab',
  advisor: 'Prof. Panagiotis Artemiadis',
  email: 'shubhamk@udel.edu',
  location: 'Newark, Delaware, USA',
  description:
    'Shubham S. Kumbhar is a robotics Ph.D. candidate at the University of Delaware working on physical human–humanoid collaboration, MPC-QP control, vision-language perception, and reinforcement learning for legged robots.',
  url: 'https://shubhamsk1999.github.io',
  // Preview mode adds noindex/nofollow to every page and disallows crawling.
  // Set to false and update public/robots.txt when the site is ready to be public.
  preview: true,
  resume: '/resume/Shubham_Kumbhar_Resume.pdf',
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
    {
      label: 'YouTube',
      href: 'https://www.youtube.com/@shubhamkumbhar3307',
      icon: 'youtube' as SocialIcon,
      handle: '@shubhamkumbhar3307',
    },
  ],
  nav: [
    { label: 'Home', href: '/' },
    { label: 'About', href: '/about/' },
    { label: 'Leadership', href: '/leadership/' },
    { label: 'Projects', href: '/projects/' },
    { label: 'Publications', href: '/publications/' },
    { label: 'Resume', href: '/resume/' },
    { label: 'Contact', href: '/contact/' },
  ],
  researchInterests: [
    'Physical human–humanoid interaction',
    'Legged locomotion and whole-body control',
    'Model predictive control and optimization',
    'Reinforcement learning for loco-manipulation',
    'Perception and shared autonomy',
    'Sim-to-real deployment',
  ],
};

export type Site = typeof site;
