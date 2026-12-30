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
  org: string;
  collaboration?: string;
};

export type ProjectContribution = string | { title: string; text: string };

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
  contributions?: ProjectContribution[];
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
    order: 3,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Sep 2023 – Sep 2025',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
    },
    overview: [
      'Human–humanoid collaborative transportation requires a robot to maintain balance while following a human partner, adapt to uncertain object dynamics, and regulate physical interaction for comfortable collaboration. This project develops a hierarchical control framework for physical human–humanoid co-transportation, validated on the Digit humanoid.',
      'The framework enables compliant and efficient heavy-object transportation through online motion adaptation and interaction-aware control, without relying on predefined trajectories.',
    ],
    contributions: [
      'Developed a hierarchical MPC-QP co-transportation framework validated on Digit with loads up to 15 kg in translation, turning, and combined motions, without prior trajectory knowledge.',
      'Designed the Interaction Linear Inverted Pendulum (I-LIP) and an admittance MPC with stiffness modulation, regulating humanoid–object compliance through footstep patterns and a low-level QP with coupled robot–object dynamics.',
      'Introduced an efficiency metric and, through hardware experiments, identified compliance settings for the footstep pattern and arms that maximize efficiency.',
      'Built the C++ deployment pipeline for whole-body control, UDP communication with Digit, motion capture, F/T sensing, live visualization, and a safety manager.',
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
      period: 'Feb 2026 – Sep 2026',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
    },
    overview: [
      'Navigating a humanoid through cluttered, dynamic environments requires tightly coupling onboard perception with footstep planning and whole-body control. This project develops a LiDAR-based perception and control framework that enables the Digit humanoid to navigate around and within moving, non-convex obstacles.',
      'Rather than approximating complex obstacle geometries with conservative convex boundaries that eliminate potentially navigable space, the framework reasons about the spatiotemporal evolution of free space, preserving viable passageways and maneuvering regions within non-convex obstacles while planning safe motion over the prediction horizon.',
    ],
    contributions: [
      'Built a LiDAR perception pipeline for Digit that constructs spatio-temporal safe corridors (convex polytopes) from particle-based maps of dynamic, cluttered environments. These polytopes provide a convex prediction of future free space and are dynamically, kinematically, and temporally consistent.',
      'Integrated the safe polytopes with LIP-based MPC footstep planning and QP-based whole-body control for real-time collision-free locomotion.',
      'Applied these constraints to standalone humanoid navigation around and inside moving non-convex obstacles, reaching 96% success in simulation and remaining robust to noise, delays, and pushes.',
      'Evaluated the framework in a 24 × 24 m² dynamic arena; ablations show iterative polytope generation outperforms single-iteration baselines.',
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
    tags: ['Shared autonomy', 'Nonlinear MPC', 'Perception', 'Intent estimation', 'LiDAR', 'Safe corridors', 'Digit'],
    cover: '/images/projects/shared-autonomy-collision.webp',
    coverAlt:
      'LiDAR map and lab view of a human and Digit co-transporting an object with a dynamic obstacle highlighted.',
    featured: true,
    order: 1,
    platform: 'Agility Robotics Digit',
    experience: {
      period: 'Nov 2025 – Present',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
    },
    overview: [
      'During physical co-transportation, a human partner may be unaware of obstacles outside their field of view or unable to account for the team’s evolving surroundings. This project develops a shared-autonomy framework in which both the human and humanoid have their own motion intents. An intent estimation module determines the human’s intended object velocity from physical interaction forces, while the humanoid generates its own motion intent. When these intents align, the humanoid acts as an active follower, accommodating the human’s intended motion. When environmental constraints require a different motion, the shared-autonomy planner generates a safer velocity command, prompting the humanoid to take task leadership and maneuver the dyad away from potential collisions while maintaining physical collaboration.',
    ],
    contributions: [
      {
        title: 'Dynamic Environment Representation',
        text: 'Extends the Dual-Structure Particle-based (DSP) map for LiDAR-based perception and implements it to construct dynamic occupancy maps, predict future obstacle particle distributions, and iteratively generate convex polytopic representations of safe, collision-free regions.',
      },
      {
        title: 'Shared-Autonomy Motion Planning',
        text: 'Develops a shared-autonomy motion-planning framework based on Model Predictive Control (MPC) that incorporates predicted free-space polytopes as constraints to plan safe dyadic navigation and generate velocity commands representing the humanoid’s desired motion intent.',
      },
      {
        title: 'Unified Whole-Body Control',
        text: 'Develops a role-agnostic Model Predictive Control with Quadratic Programming (MPC-QP) whole-body control framework that implements the desired humanoid motion during both active following and autonomous leadership, enabling seamless transitions between the two behaviors.',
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
      period: 'Nov 2026 – Present',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
      collaboration: 'In collaboration with Arjun Nandakumar (MS in Robotics, University of Delaware).',
    },
    overview: [
      'Intuitive physical collaboration requires a humanoid to understand a human partner’s semantic intent while autonomously managing the physical execution of the task. This project develops a vision-language-guided shared-autonomy framework that decouples semantic and physical task leadership: the human specifies the task and provides high-level intent, while the humanoid takes physical leadership of co-transportation through 3D object perception, tracking, and autonomous navigation.',
    ],
    contributions: [
      'Integrated a Qwen3-VL pipeline with LiDAR object tracking in ROS 2 for semantic leader-intent recognition, enabling Digit to take navigation leadership from the human; validated in experiments.',
      'Fused 2D semantic detections with LiDAR data for 3D object localization and persistent tracking, using motion prediction and periodic vision-language model queries to verify and reacquire task-relevant objects.',
      'Deployed the framework on Digit for robot-led co-transportation tasks involving objects specified by the human through natural-language instructions.',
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
    shortTitle: 'Vision-Free Navigation',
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
    order: 2,
    platform: 'Agility Robotics Digit v3',
    experience: {
      period: 'Oct 2026 – Present',
      org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
    },
    overview: [
      'This project develops deep reinforcement learning-based control policies for humanoid locomotion and vision-free navigation around static obstacles on the Digit robot. The framework combines learned locomotion with compliant physical interaction, enabling the humanoid to explore its surroundings, detect obstacles through contact, and navigate using proprioceptive feedback alone, without relying on external vision or range sensors.',
    ],
    contributions: [
      'Trained a locomotion policy for velocity tracking and gait shaping, with domain randomization (including random control delays) and sagittal-plane mirror symmetry for robustness and sample efficiency.',
      'Achieved zero-shot sim-to-real transfer of learned locomotion policies to the Digit humanoid.',
      'Combined model-based arm impedance control with an RL locomotion policy for compliant interaction with the environment, training the legs with the controller in the loop to adapt to its torques.',
      'Trained a high-level policy on top of this controller that outputs velocity commands and arm targets, learning to probe with compliant hands to locate and navigate static obstacles using proprioception only.',
      'Validated the framework in simulation; working toward real-robot experiments on Digit.',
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
      org: 'DRAIL Lab, University of Delaware · Research Assistant · Advisor: Dr. Ioannis Poulakakis',
    },
    overview: [
      'Footstep planning in cluttered environments must jointly guarantee obstacle avoidance and locomotion stability. This line of work develops capturability-aware MPC formulations that remain recursively feasible while navigating constrained spaces.',
      'The framework is validated on the Digit humanoid in simulation across cluttered and constrained environments, including in-place walking when paths are blocked.',
    ],
    contributions: [
      'Derived N-step capture regions for the LIP under asymmetric reachability constraints and designed a recursively feasible sequential MPC for footstep planning in constrained regions.',
      'Introduced capturability-aware switching between obstacle-free corridors and used control barrier functions in the QP to establish closed-loop recursive feasibility.',
      'Extended the framework to cluttered environments using axis-aligned safe corridors, with autonomous in-place walking when paths are blocked.',
      'Achieved 92–94% success in cluttered simulations with planning cost largely independent of the prediction horizon.',
      'Validated the framework in MuJoCo on Digit, including turning motions.',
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
      org: 'INDUS Lab, IIT Bombay · Undergraduate and Master’s Researcher · Advisor: Dr. Vivek Sangwan',
    },
    overview: [
      'This project designed and manufactured a 7-DOF lower-limb exoskeleton for gait rehabilitation of stroke patients, with the goal of providing adaptive assistance only when needed.',
      'The system was tested in a lab test rig to track human gait patterns and evaluate assistive control strategies.',
    ],
    contributions: [
      'Designed, built, and controlled a 7-DOF lower-limb exoskeleton; designed a novel adaptive assist-as-needed controller using Lyapunov analysis.',
      'Implemented PD control on a dSPACE MicroLabBox and estimated human joint torques from exoskeleton pose and force/torque measurements.',
      'Derived an adaptive assist-as-needed controller without knowledge of the human leg’s inertial parameters, creating a force field around the leg that assists only when needed.',
      'Published the exoskeleton work at IMECE 2022.',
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
