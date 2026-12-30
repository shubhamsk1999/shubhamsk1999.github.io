import { site } from './site';

export interface EducationItem {
  school: string;
  degree: string;
  period: string;
  details: string;
  advisor?: string;
  advisorUrl?: string;
  honors?: string[];
}

export const education: EducationItem[] = [
  {
    school: 'University of Delaware',
    degree: 'Ph.D. in Mechanical Engineering',
    period: 'Expected May 2027',
    details: 'GPA 3.821/4.0 · HORC Lab',
    advisor: site.advisor,
    advisorUrl: site.advisorUrl,
    honors: ['Laird Fellowship Finalist'],
  },
  {
    school: 'Indian Institute of Technology Bombay',
    degree: 'B.Tech + M.Tech in Mechanical Engineering',
    period: '2017 – 2022',
    details: 'CGPA 8.52/10 · INDUS Lab',
    advisor: 'Dr. Vivek Sangwan',
    honors: [
      'Undergraduate Research Award for “Explorations on Mobility using Limbs: Exoskeletons and Acrobatic Robots”',
      'JEE Advanced All India Rank 1687 (99.01 percentile, 0.15 million candidates)',
    ],
  },
];

export type SkillIcon = 'software' | 'simulation' | 'hardware';

export interface SkillGroup {
  icon: SkillIcon;
  title: string;
  items: string[];
}

export const skills: SkillGroup[] = [
  {
    icon: 'software',
    title: 'Software',
    items: [
      'C++',
      'Python',
      'ROS 2',
      'CasADi',
      'qpOASES',
      'PyTorch',
      'TensorFlow',
      'MATLAB',
      'Git',
      'Real-time shared-memory & UDP pipelines',
    ],
  },
  {
    icon: 'simulation',
    title: 'Simulation',
    items: [
      'MuJoCo',
      'MuJoCo-Warp',
      'mjlab',
      'Isaac Lab',
      'Isaac Sim',
      'Genesis',
      'Simulink',
    ],
  },
  {
    icon: 'hardware',
    title: 'Hardware & Sensing',
    items: [
      'Agility Robotics Digit (v3)',
      'LiDAR',
      'Force/torque sensors',
      'Motion capture',
      'SolidWorks',
      'Fusion 360',
      'AutoCAD',
    ],
  },
];
