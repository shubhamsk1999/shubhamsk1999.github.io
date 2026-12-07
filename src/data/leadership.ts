export type LeadershipIcon = 'rocket' | 'presentation' | 'handshake';

export const leadershipStats = [
  { value: '3+ yrs', label: 'RGSO leadership' },
  { value: '23', label: 'Seminars hosted' },
  { value: '10+', label: 'AeroQuest participants' },
  { value: '3', label: 'Students mentored' },
];

export const leadershipRoles = [
  {
    period: 'Oct 2023 – Present',
    title: 'Founding Member',
    description: 'Helped establish RGSO and shape its early direction.',
    current: false,
  },
  {
    period: 'Oct 2023 – Sept 2024',
    title: 'Treasurer',
    description: 'Managed the organization’s budget and event funding.',
    current: false,
  },
  {
    period: 'Oct 2024 – Apr 2025',
    title: 'Vice President',
    description: 'Supported operations, events, and the seminar series.',
    current: false,
  },
  {
    period: 'May 2025 – Present',
    title: 'President',
    description: 'Leading the organization’s technical, career, and community initiatives.',
    current: true,
  },
];

export const leadershipInitiatives: {
  icon: LeadershipIcon;
  title: string;
  tag: string;
  description: string;
  points: string[];
}[] = [
  {
    icon: 'rocket',
    title: 'AeroQuest',
    tag: 'Flagship project',
    description:
      'A hands-on drone project that takes students through the full robotics stack.',
    points: [
      'Students work across control, simulation, estimation, and ROS.',
      '~10 participants build skills that go far beyond the classroom.',
    ],
  },
  {
    icon: 'presentation',
    title: 'CARS Seminar Series',
    tag: 'Weekly series',
    description:
      'A weekly seminar series run with the Center for Autonomous and Robotic Systems.',
    points: [
      '~23 seminars featuring academic and industry speakers.',
      'Guests from Caltech, UPenn GRASP Lab, Cornell, UMD, George Mason, NVIDIA, and more.',
    ],
  },
  {
    icon: 'handshake',
    title: 'Industry & Networking',
    tag: 'Career & community',
    description:
      'Events that connect students with robotics companies, labs, and each other.',
    points: [
      'Organized an industry panel with the UD Career Center, including NVIDIA and Persona AI.',
      'Hosted lab tours and coffee hours for students across campus.',
    ],
  },
];

export const mentees = [
  {
    name: 'Shubham Shah',
    degree: 'MS in Robotics, University of Delaware',
    period: 'Sept 2025 – Nov 2025',
    project: 'Human Intent Prediction',
    points: [
      'Designed an EKF to estimate the leader’s intention in leader–follower physical human–humanoid interaction.',
      'Collected and processed ROS 2 bags with human skeleton, object pose, and force/torque data to tune the estimator.',
    ],
    tags: ['EKF', 'ROS 2', 'pHRI'],
  },
  {
    name: 'Riya Banarwal',
    degree: 'MS in Robotics, University of Delaware',
    period: 'Sept 2024 – May 2025',
    project: 'Motion & F/T Data Collection Framework',
    points: [
      'Developed C++ code for gravity compensation and offset calibration of ATI Axia130 M125 force/torque sensors.',
      'Built ROS 2 nodes for human skeleton and object pose data collection from the motion capture system.',
    ],
    tags: ['C++', 'ROS 2', 'F/T sensing', 'Motion capture'],
  },
  {
    name: 'Louis Dibiase',
    degree: 'M.E. Undergraduate, University of Delaware',
    period: 'Sept 2024 – Apr 2025',
    project: 'Passive Wrists & Object for Digit',
    points: [
      'Designed and manufactured a custom object with an integrated force/torque sensor for human–humanoid co-transportation.',
      'Developed passive wrist-like articulation for the Digit humanoid and the required attachments.',
    ],
    tags: ['Mechanical design', 'Manufacturing', 'F/T sensing'],
  },
];

export const serviceItems = [
  {
    title: 'CARS collaboration',
    description:
      'Co-hosted the weekly robotics seminar series with UD’s Center for Autonomous and Robotic Systems, bringing external speakers to campus.',
  },
  {
    title: 'Lab tours & networking',
    description:
      'Organized visits to robotics labs so graduate students could see research up close and connect with the people behind it.',
  },
  {
    title: 'Social events',
    description:
      'Hosted coffee hours and cross-disciplinary meetups—often with robots in tow—to make the robotics community more visible and welcoming.',
  },
];
