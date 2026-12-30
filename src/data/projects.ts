export type ProjectStatus =
  | 'Published'
  | 'Accepted'
  | 'Preprint'
  | 'Under review'
  | 'In preparation'
  | 'Project';

export type ProjectCategory =
  | 'Human-Humanoid'
  | 'Locomotion'
  | 'Learning'
  | 'Perception'
  | 'Rehab';

export type ProjectLink = {
  label: string;
  href: string;
  icon?: 'paper' | 'video' | 'code' | 'external';
};

export type ProjectMedia = {
  src: string;
  alt: string;
  caption?: string;
};

export type ProjectExperience = {
  period: string;
  title: string;
  org: string;
  points: string[];
};

export type Project = {
  slug: string;
  title: string;
  shortTitle: string;
  tagline: string;
  summary: string;
  year: string;
  status: ProjectStatus;
  statusNote?: string;
  detailLevel: 'full' | 'bullets';
  categories: ProjectCategory[];
  tags: string[];
  cover: string;
  coverAlt: string;
  featured?: boolean;
  order: number;
  platform?: string;
  experience?: ProjectExperience;
  overview?: string[];
  bullets?: string[];
  highlights?: string[];
  results?: { value: string; label: string }[];
  stack?: string[];
  youtubeId?: string;
  video?: { src: string; poster: string; title: string };
  gallery?: ProjectMedia[];
  publications?: { label: string; href?: string; status?: string }[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: 'collaborative-transportation',
    title: 'Efficient and Compliant Human–Humanoid Collaborative Transportation',
    shortTitle: 'Collaborative Transportation',
    tagline: 'MPC-QP control that lets a humanoid carry heavy loads with a human partner.',
    summary:
      'A hierarchical MPC-QP framework for physical human–humanoid co-transportation, validated on the Digit humanoid with payloads up to 15 kg.',
    year: '2023–2025',
    status: 'Published',
    statusNote: 'Autonomous Robots 2026 · ICRA 2025',
    detailLevel: 'full',
    categories: ['Human-Humanoid'],
    tags: ['MPC', 'QP', 'pHRI', 'Digit', 'ROS 2', 'MuJoCo'],
    cover: '/images/projects/transportation-cover.webp',
    coverAlt:
      'A human and the Digit humanoid collaboratively carrying a table in a lab.',
    featured: true,
    order: 1,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Sep 2023 – Sep 2025',
      title: 'Efficient Physical Human–Humanoid Co-Transportation of Heavy Objects',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      points: [
        'Developed a hierarchical MPC-QP co-transportation framework validated on Digit with loads up to 15 kg in translation, turning, and combined motions, without prior trajectory knowledge.',
        'Designed the Interaction LIP and an admittance MPC with stiffness modulation, regulating humanoid–object compliance via footstep patterns and a low-level QP with coupled robot–object dynamics.',
        'Introduced an efficiency metric and, through hardware experiments, identified the compliance settings for the footstep pattern and arms that maximize efficiency.',
        'Built the C++ deployment pipeline for whole-body control, UDP communication with Digit, motion capture, F/T sensing, and live visualization, with a safety manager.',
      ],
    },
    overview: [
      'Human–humanoid collaborative transportation requires the robot to stay balanced while following a human partner, adapt to unknown object dynamics, and maintain a comfortable physical interaction. This work develops a hierarchical control framework that couples high-level footstep planning with a low-level whole-body controller.',
      'At the planning layer, an Interaction Linear Inverted Pendulum (I-LIP) model, an admittance model, and an MPC formulation generate compliant, dynamically feasible footsteps. A stiffness modulation mechanism regulates the robot–object interaction, while an object-informed QP whole-body controller tracks the plan using the coupled humanoid–object dynamics.',
      'The framework was validated in MuJoCo and deployed on the Digit humanoid through a ROS 2 C++ pipeline. Real-world experiments include translation, turning, and combined motions with a 15 kg payload, all without a predefined desired trajectory.',
    ],
    highlights: [
      'Interaction Linear Inverted Pendulum (I-LIP) with admittance and MPC for compliant footstep planning',
      'Object-informed QP whole-body control with real-time stiffness modulation',
      'Efficiency metric linking compliance to human effort and robot balance',
      'ROS 2 C++ deployment with UDP communication, motion capture, F/T sensing, live visualization, and a safety manager',
      'Real-world Digit experiments: translation, turning, and combined motions',
    ],
    results: [
      { value: '15 kg', label: 'co-transport payload' },
      { value: '2', label: 'peer-reviewed papers' },
      { value: 'Real', label: 'Digit hardware validation' },
      { value: '3+', label: 'co-transport motion types' },
    ],
    stack: [
      'C++',
      'Python',
      'ROS 2',
      'MuJoCo',
      'CasADi',
      'qpOASES',
      'OptiTrack',
      'Force/torque sensing',
    ],
    youtubeId: 'VeCh9ycYWWA',
    publications: [
      {
        label: 'Kumbhar, Kulkarni & Artemiadis - Autonomous Robots, 2026',
        href: 'https://doi.org/10.1007/s10514-026-10271-6',
      },
      {
        label: 'Kumbhar & Artemiadis - ICRA 2025',
        href: 'https://doi.org/10.1109/ICRA55743.2025.11128037',
      },
    ],
    links: [
      { label: 'Journal paper', href: 'https://doi.org/10.1007/s10514-026-10271-6', icon: 'paper' },
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=VeCh9ycYWWA', icon: 'video' },
    ],
  },
  {
    slug: 'lidar-humanoid-navigation',
    title: 'LiDAR-Based Humanoid Navigation in Dynamic, Non-Convex Environments',
    shortTitle: 'LiDAR Humanoid Navigation',
    tagline: 'Real-time perception-to-control navigation through moving, non-convex obstacles.',
    summary:
      'A full-stack LiDAR perception, safe-corridor planning, LIP-MPC, and whole-body control framework for the Digit humanoid.',
    year: '2026',
    status: 'Under review',
    statusNote: 'IEEE RA-L · arXiv 2026',
    detailLevel: 'full',
    categories: ['Locomotion', 'Perception'],
    tags: ['LiDAR', 'DSP map', 'MPC', 'WBC', 'Digit', 'ROS 2'],
    cover: '/images/projects/lidar-cover.webp',
    coverAlt: 'Simulation view of the Digit humanoid navigating around a moving U-shaped obstacle.',
    order: 5,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Nov 2025 – Present',
      title: 'LiDAR-Based Navigation & Shared Autonomy for Human–Humanoid Teams',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      points: [
        'Built a LiDAR perception pipeline for Digit that constructs spatio-temporal safe corridors (convex polytopes) from particle-based maps of dynamic, cluttered environments.',
        'Applied these constraints to standalone humanoid navigation around and inside moving non-convex obstacles, reaching 96% success in simulation and remaining robust to noise, delays, and pushes.',
      ],
    },
    overview: [
      'Navigating a humanoid through dynamic, non-convex environments requires tightly coupling onboard perception with footstep planning and whole-body control. This work presents a real-time framework that constructs spatio-temporal safe corridors directly from LiDAR-based particle representations.',
      'The pipeline combines a modified DSP dynamic occupancy map, A* global guidance, LIP trajectory sampling, a capture-region-constrained MPC, and a QP-based whole-body controller. It reasons about future obstacle occupancy over the prediction horizon instead of collapsing the scene into simplified convex bounds.',
      'In MuJoCo simulations on Digit, the framework achieved a 96% success rate navigating around and inside moving non-convex obstacles in a 24 × 24 m² arena. Ablations show that iterative polytope generation outperforms single-iteration baselines, and the method is robust to clutter, sensor noise, control delays, and force perturbations.',
    ],
    highlights: [
      'Spatio-temporal safe corridors built directly from LiDAR particle representations',
      'A* guidance, LIP sampling, capture-region-constrained MPC, and whole-body control',
      'Navigation around and within moving non-convex obstacles',
      '96% success rate in a 24 × 24 m² dynamic arena',
      'Robustness to clutter, sensor noise, control delays, and force perturbations',
    ],
    results: [
      { value: '96%', label: 'navigation success rate' },
      { value: '24 × 24 m²', label: 'dynamic simulation arena' },
      { value: '360°', label: 'LiDAR perception' },
      { value: 'Real-time', label: 'perception-to-control loop' },
    ],
    stack: [
      'C++',
      'Python',
      'ROS 2',
      'MuJoCo',
      'Gazebo',
      'DSP map',
      'LIP-MPC',
      'qpOASES',
    ],
    video: {
      src: '/videos/lidar-navigation.mp4',
      poster: '/images/projects/lidar-cover.webp',
      title: 'LiDAR-based humanoid navigation in dynamic, non-convex environments',
    },
    gallery: [
      {
        src: '/images/projects/lidar-1.webp',
        alt: 'LiDAR particle map with dynamic obstacles and predicted occupancy.',
        caption: 'Future particle occupancy prediction over the MPC horizon.',
      },
      {
        src: '/images/projects/lidar-2.webp',
        alt: 'Digit navigating through a simulated arena with moving obstacles.',
        caption: 'Motion planning around moving obstacles in the 24 × 24 m² arena.',
      },
      {
        src: '/images/projects/lidar-3.webp',
        alt: 'Digit navigating inside a U-shaped obstacle.',
        caption: 'Navigation within a non-convex, moving structure.',
      },
    ],
    publications: [
      {
        label: 'Kumbhar & Artemiadis - arXiv:2610.17232, 2026',
        href: 'https://arxiv.org/abs/2610.17232',
      },
    ],
    links: [
      { label: 'arXiv paper', href: 'https://arxiv.org/abs/2610.17232', icon: 'paper' },
    ],
  },
  {
    slug: 'shared-autonomy-collision-safety',
    title: 'Shared Autonomy for Collision Safety in Physical Human–Humanoid Collaboration',
    shortTitle: 'Shared Autonomy - Collision Safety',
    tagline: 'Leader/follower role switching for safe co-transportation around moving obstacles.',
    summary:
      'A shared-autonomy framework that lets a humanoid switch roles and adjust the human’s intended trajectory to avoid obstacles beyond the human’s view.',
    year: '2025–Present',
    status: 'In preparation',
    detailLevel: 'bullets',
    categories: ['Human-Humanoid', 'Perception'],
    tags: ['Shared autonomy', 'Nonlinear MPC', 'Perception', 'Force estimation', 'LiDAR', 'Safe corridors', 'Digit'],
    cover: '/images/projects/shared-autonomy-collision.webp',
    coverAlt:
      'LiDAR map and lab view of a human and Digit co-transporting an object with a dynamic obstacle highlighted.',
    featured: true,
    order: 2,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Nov 2025 – Present',
      title: 'LiDAR-Based Navigation & Shared Autonomy for Human–Humanoid Teams',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      points: [
        'Extended the constraints to a shared-autonomy MPC planner for co-transportation: Digit switches from active follower to leader to avoid obstacles outside the human’s field of view; validated on hardware.',
      ],
    },
    bullets: [
      'Estimates the human’s intended object velocity from physical interaction forces.',
      'Switches the humanoid between leader and follower roles with a nonlinear MPC.',
      'Uses a unified low-level MPC-QP controller across both shared-autonomy modes.',
      'Uses spatio-temporal safe corridors from LiDAR to avoid moving obstacles outside the human’s field of view.',
      'Validated on hardware with the Digit humanoid.',
    ],
    stack: [
      'Shared autonomy',
      'Nonlinear MPC',
      'MPC-QP',
      'Force estimation',
      'MuJoCo',
      'LiDAR',
      'ROS 2',
      'Digit',
    ],
    youtubeId: 'lVP8iW4ik4E',
    links: [
      {
        label: 'Watch on YouTube',
        href: 'https://www.youtube.com/watch?v=lVP8iW4ik4E',
        icon: 'video',
      },
    ],
  },
  {
    slug: 'semantic-intent-shared-autonomy',
    title: 'Semantic Intent-Guided Shared Autonomy for Physical Human–Humanoid Collaboration',
    shortTitle: 'VLM-Guided Shared Autonomy',
    tagline: 'Vision-language perception and shared autonomy for intuitive physical collaboration.',
    summary:
      'A Qwen3-VL and LiDAR perception stack that recognizes semantic leader intent and enables Digit to take navigation leadership from a human partner.',
    year: '2026–Present',
    status: 'In preparation',
    detailLevel: 'bullets',
    categories: ['Human-Humanoid', 'Perception'],
    tags: ['Vision-language models', 'Qwen3-VL', 'LiDAR', '3D tracking', 'ROS 2'],
    cover: '/images/projects/vlm-shared-autonomy.webp',
    coverAlt:
      'LiDAR point cloud and lab view showing a human collaborator highlighted by semantic perception.',
    featured: true,
    order: 4,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Nov 2025 – Present',
      title: 'LiDAR-Based Navigation & Shared Autonomy for Human–Humanoid Teams',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      points: [
        'Integrated a Qwen3-VL pipeline with LiDAR object tracking in ROS 2 for semantic leader-intent recognition, enabling Digit to take navigation leadership from the human; validated in experiments.',
      ],
    },
    bullets: [
      'Integrates a Qwen3-VL pipeline with LiDAR object tracking in ROS 2 for semantic leader-intent recognition.',
      'Enables Digit to take navigation leadership from the human based on recognized intent.',
      'Associates 2D semantic detections with LiDAR points for 3D object localization.',
      'Tracks task-relevant objects with motion prediction and trimmed ICP, periodically re-querying the vision-language model to verify or reacquire the target.',
      'Validated in experiments with the Digit humanoid.',
    ],
    stack: [
      'Qwen3-VL',
      'Vision-language models',
      'LiDAR',
      'Point-cloud clustering',
      'ICP',
      'ROS 2',
      'Python',
      'Digit',
    ],
    youtubeId: 'gzuv-cC_0K0',
    links: [
      {
        label: 'Watch on YouTube',
        href: 'https://www.youtube.com/watch?v=gzuv-cC_0K0',
        icon: 'video',
      },
    ],
  },
  {
    slug: 'digit-rl-locomotion',
    title: 'Deep RL Humanoid Locomotion and Vision-Free Static-Obstacle Navigation',
    shortTitle: 'Digit RL & Navigation',
    tagline: 'Reinforcement learning for locomotion, zero-shot sim-to-real, and vision-free static-obstacle navigation on Digit.',
    summary:
      'A deep RL pipeline for humanoid locomotion, arm impedance control, and proprioceptive static-obstacle navigation on the Digit humanoid.',
    year: '2026–Present',
    status: 'In preparation',
    detailLevel: 'bullets',
    categories: ['Learning', 'Locomotion'],
    tags: ['Reinforcement learning', 'PPO', 'Sim-to-real', 'Impedance control', 'mjlab', 'MuJoCo-Warp', 'Digit'],
    cover: '/images/projects/digit-rl.webp',
    coverAlt: 'The Digit humanoid standing in a lab with a researcher nearby.',
    featured: true,
    order: 3,
    platform: 'Agility Robotics Digit v3',
    experience: {
      period: 'Oct 2026 – Present',
      title: 'Deep RL Humanoid Locomotion and Vision-Free Static-Obstacle Navigation',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      points: [
        'Trained a locomotion policy for velocity tracking and gait shaping, with domain randomization (including random control delays) and sagittal-plane mirror symmetry for robustness and sample efficiency.',
        'Achieved zero-shot sim-to-real transfer of learned locomotion policies to the Digit humanoid.',
        'Combined model-based arm impedance control with an RL locomotion policy for compliant interaction with the environment, training the legs with the controller in the loop to adapt to its torques.',
        'Trained a high-level policy on top of this controller that outputs velocity commands and arm targets, learning to probe with compliant hands to locate and navigate static obstacles using proprioception only.',
        'Validated the framework in simulation; working toward real-robot experiments on Digit.',
      ],
    },
    bullets: [
      'Trains a locomotion policy for velocity tracking and gait shaping with domain randomization (including random control delays) and sagittal-plane mirror symmetry.',
      'Achieves zero-shot sim-to-real transfer of learned locomotion policies to the Digit humanoid.',
      'Combines model-based arm impedance control with an RL locomotion policy for compliant interaction, training the legs with the controller in the loop to adapt to its torques.',
      'Trains a high-level policy that outputs velocity commands and arm targets, learning to probe with compliant hands to locate and navigate static obstacles using proprioception only.',
      'Validated in simulation, with real-robot experiments on Digit in progress.',
    ],
    stack: [
      'Reinforcement learning',
      'PPO',
      'rsl_rl',
      'mjlab',
      'MuJoCo-Warp',
      'Arm impedance control',
      'Python',
      'Digit',
    ],
    youtubeId: 'XlwvP-3onuI',
    links: [
      {
        label: 'Watch on YouTube',
        href: 'https://www.youtube.com/watch?v=XlwvP-3onuI',
        icon: 'video',
      },
    ],
  },
  {
    slug: 'capturability-footstep-planning',
    title: 'Capturability-Aware Footstep Planning in Cluttered Environments',
    shortTitle: 'Capturability-Aware Navigation',
    tagline: 'Recursively feasible MPC that keeps bipedal walking stable in cluttered spaces.',
    summary:
      'A capturability-aware sequential MPC framework for LIP-based humanoid footstep planning with safe corridors and recursive feasibility guarantees.',
    year: '2022–2023',
    status: 'Published',
    statusNote: 'ICRA 2025 · Humanoids 2026',
    detailLevel: 'full',
    categories: ['Locomotion'],
    tags: ['Capturability', 'MPC', 'LIP', 'Safe corridors', 'CBFs', 'Digit'],
    cover: '/images/projects/capturability-cover.webp',
    coverAlt:
      'Simulation of Digit walking toward a doorway with a plot of the divergent component of motion.',
    order: 6,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Dec 2022 – Dec 2023',
      title: 'Bipedal Navigation in Cluttered Spaces using the Capturability Framework',
      org: 'DRAIL Lab, University of Delaware · Research Assistant · Advisor: Dr. Ioannis Poulakakis',
      points: [
        'Derived N-step capture regions for the LIP under asymmetric reachability constraints and designed a recursively feasible sequential MPC for footstep planning in constrained regions.',
        'Introduced capturability-aware switching between obstacle-free corridors and used control barrier functions in the QP to establish closed-loop recursive feasibility.',
        'Validated the framework in MuJoCo on Digit, including turning motions.',
      ],
    },
    overview: [
      'Footstep planning in cluttered environments must jointly guarantee obstacle avoidance and locomotion stability. This line of work develops capturability-aware MPC formulations that remain recursively feasible while navigating constrained spaces.',
      'The ICRA 2025 paper derives N-step capture regions for the Linear Inverted Pendulum under asymmetric reachability constraints. A capturability-aware switching logic allows transitions between obstacle-free corridors, and control barrier functions establish sufficient conditions for recursive feasibility across the full MPC-QP loop.',
      'The Humanoids 2026 paper extends the framework to cluttered environments using safe corridors built from intersecting axis-aligned rectangles. The sequential MPC switches to in-place walking when obstructions are encountered, achieving 92–94% success in cluttered simulations with computational cost largely independent of the prediction horizon.',
    ],
    highlights: [
      'N-step capture regions for LIP under asymmetric reachability constraints',
      'Recursively feasible sequential MPC across safe-corridor transitions',
      'Control barrier function conditions for the full MPC-QP control loop',
      'Autonomous in-place walking when paths are unexpectedly blocked',
      '92–94% success in cluttered environments, horizon-independent compute',
    ],
    results: [
      { value: '92–94%', label: 'success in cluttered environments' },
      { value: '2', label: 'papers: ICRA + Humanoids' },
      { value: 'Horizon-independent', label: 'planning cost' },
      { value: 'In-place', label: 'safe failure mode' },
    ],
    stack: [
      'C++',
      'Python',
      'MuJoCo',
      'CasADi',
      'qpOASES',
      'LIP-MPC',
      'Whole-body control',
      'Control barrier functions',
    ],
    youtubeId: '-sNLIdm81gE',
    gallery: [
      {
        src: '/images/projects/capturability-com-paths.webp',
        alt: 'Plot showing paths of the center of mass in a constrained corridor.',
        caption: 'Capture-region-aware path planning in constrained regions.',
      },
    ],
    publications: [
      {
        label: 'Kumbhar, Kulkarni & Poulakakis - ICRA 2025',
        href: 'https://doi.org/10.1109/ICRA55743.2025.11128831',
      },
      {
        label: 'Kyriakopoulos et al. - Humanoids 2026, accepted',
        href: 'https://arxiv.org/abs/2611.10169',
      },
      {
        label: 'Kumbhar, Narkhede & Poulakakis - ECC 2027',
        status: 'Under review',
      },
    ],
    links: [
      {
        label: 'ICRA 2025 paper',
        href: 'https://doi.org/10.1109/ICRA55743.2025.11128831',
        icon: 'paper',
      },
      { label: 'Humanoids 2026 paper', href: 'https://arxiv.org/abs/2611.10169', icon: 'paper' },
      { label: 'Watch on YouTube', href: 'https://www.youtube.com/watch?v=-sNLIdm81gE', icon: 'video' },
    ],
  },
  {
    slug: 'lower-limb-exoskeleton',
    title: 'Development and Control of a Lower-Limb Exoskeleton',
    shortTitle: 'Lower-Limb Exoskeleton',
    tagline: 'A 7-DOF gait rehabilitation exoskeleton with adaptive assist-as-needed control.',
    summary:
      'Designed and manufactured a 7-DOF lower-limb exoskeleton and an adaptive assist-as-needed controller for stroke gait rehabilitation.',
    year: '2019–2022',
    status: 'Published',
    statusNote: 'IMECE 2022',
    detailLevel: 'full',
    categories: ['Rehab'],
    tags: ['Exoskeleton', 'Gait rehabilitation', 'Lyapunov', 'dSPACE', 'PAC control'],
    cover: '/images/projects/exoskeleton-cover.webp',
    coverAlt: 'The lower-limb exoskeleton test rig in a lab with a white backdrop.',
    order: 7,
    platform: '7-DOF lower-limb exoskeleton',
    experience: {
      period: 'Dec 2019 – Jun 2022',
      title: 'Explorations on Mobility Using Limbs: Exoskeletons and Acrobatic Robots',
      org: 'INDUS Lab, IIT Bombay · Undergraduate and Master’s Researcher · Advisor: Dr. Vivek Sangwan',
      points: [
        'Designed, built, and controlled a 7-DOF lower-limb exoskeleton; designed a novel adaptive assist-as-needed controller using Lyapunov analysis.',
        'Planned near-periodic acrobot handspring motions and designed a torque-switching strategy that increased the solution space sixfold.',
        'Published the exoskeleton work at IMECE 2022.',
      ],
    },
    overview: [
      'This project designed and manufactured a 7-DOF lower-limb exoskeleton for gait rehabilitation of stroke patients. The hardware was driven with PD control using a dSPACE MicroLabBox, and the system was used to track human gait patterns.',
      'An adaptive assist-as-needed controller was designed using Lyapunov theory to provide gait assistance without knowledge of the human leg’s inertial parameters. Human joint torques were estimated from the exoskeleton pose and force/torque measurements, creating a force field around the leg that provides assistance only when needed.',
    ],
    highlights: [
      '7-DOF lower-limb exoskeleton designed and manufactured for gait rehabilitation',
      'PD control implemented on a dSPACE MicroLabBox',
      'Adaptive assist-as-needed controller derived using Lyapunov theory',
      'Human joint torque estimation from exoskeleton pose and force/torque sensing',
      'Human gait tracking and assistive force-field behavior',
    ],
    results: [
      { value: '7-DOF', label: 'lower-limb exoskeleton' },
      { value: 'IMECE 2022', label: 'peer-reviewed paper' },
      { value: 'Adaptive', label: 'assist-as-needed control' },
      { value: 'dSPACE', label: 'real-time control hardware' },
    ],
    stack: [
      'SolidWorks',
      'MATLAB/Simulink',
      'dSPACE MicroLabBox',
      'PD control',
      'Lyapunov methods',
      'Force/torque sensing',
    ],
    gallery: [
      {
        src: '/images/projects/exoskeleton-cad.webp',
        alt: 'CAD model of the 7-DOF lower-limb exoskeleton test rig.',
        caption: 'CAD model of the exoskeleton test rig.',
      },
      {
        src: '/images/projects/exoskeleton-hardware.webp',
        alt: 'Close-up of the exoskeleton leg mechanism and actuator hardware.',
        caption: 'Fabricated leg mechanism and actuator assembly.',
      },
      {
        src: '/images/projects/exoskeleton-electronics.webp',
        alt: 'Electronics enclosure with motor drivers and control hardware.',
        caption: 'Electronics and motor-drive enclosure.',
      },
    ],
    publications: [
      {
        label: 'Kumbhar & Sangwan - IMECE 2022',
        href: 'https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2022/86663/1156966',
      },
    ],
    links: [
      {
        label: 'IMECE 2022 paper',
        href: 'https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2022/86663/1156966',
        icon: 'paper',
      },
    ],
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);
