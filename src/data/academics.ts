export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  details: string;
}

export const education: EducationItem[] = [
  {
    school: 'University of Delaware',
    degree: 'Ph.D. in Mechanical Engineering',
    period: 'Sept 2022 – Expected Aug 2027',
    details: 'GPA 3.821/4.0 · HORC Lab · Advisor: Prof. Panagiotis Artemiadis',
  },
  {
    school: 'Indian Institute of Technology Bombay',
    degree: 'B.Tech + M.Tech (4+1) in Mechanical Engineering',
    period: '2017 – 2022',
    details: 'CGPA 8.52/10.0 · INDUS Lab · Advisor: Prof. Vivek Sangwan',
  },
];

export type SkillIcon = 'cpu' | 'bot' | 'circuit' | 'wrench';

export interface SkillGroup {
  icon: SkillIcon;
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    icon: 'cpu',
    title: 'Programming & AI/ML',
    items: [
      'Python',
      'C++',
      'PyTorch',
      'TensorFlow',
      'MATLAB',
      'Reinforcement learning (PPO)',
      'Vision-language models',
    ],
  },
  {
    icon: 'bot',
    title: 'Robotics & Systems',
    items: [
      'ROS 2',
      'MPC-QP',
      'CasADi / qpOASES',
      'Real-time control',
      'Motion capture',
      'Force/torque sensing',
    ],
  },
  {
    icon: 'circuit',
    title: 'Modeling & Simulation',
    items: ['MuJoCo', 'Isaac Sim', 'Isaac Lab', 'Genesis', 'Simulink'],
  },
  {
    icon: 'wrench',
    title: 'Design & Documentation',
    items: ['SolidWorks', 'AutoCAD', 'Fusion 360', 'LaTeX', 'Git'],
  },
];

export interface ResearchArea {
  title: string;
  description: string;
}

export const researchAreas: ResearchArea[] = [
  {
    title: 'Physical Human–Humanoid Interaction',
    description:
      'Compliant control, intent estimation, and shared autonomy for robots that physically collaborate with people.',
  },
  {
    title: 'Perception & Shared Autonomy',
    description:
      'LiDAR, vision-language models, and safe-corridor planning for navigation in cluttered, dynamic environments.',
  },
  {
    title: 'Legged Locomotion & Whole-Body Control',
    description:
      'Capture-aware planning, MPC, and QP control for dynamic bipedal walking in constrained spaces.',
  },
  {
    title: 'Learning for Loco-Manipulation',
    description:
      'Reinforcement learning and sim-to-real pipelines for humanoid standing, walking, and object interaction.',
  },
];
