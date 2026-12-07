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
  overview?: string[];
  bullets?: string[];
  highlights?: string[];
  results?: { value: string; label: string }[];
  stack?: string[];
  youtubeId?: string;
  video?: { src: string; poster: string; title: string };
  gallery?: ProjectMedia[];
  publications?: { label: string; href: string }[];
  links?: ProjectLink[];
};

export const projects: Project[] = [
  {
    slug: 'collaborative-transportation',
    title: 'Efficient and Compliant Human–Humanoid Collaborative Transportation',
    shortTitle: 'Collaborative Transportation',
    tagline: 'MPC-QP control that lets a humanoid carry heavy loads with a human partner.',
    summary:
      'A hierarchical MPC-QP framework for physical human–humanoid co-transportation, validated on the Digit humanoid with payloads up to 16 kg.',
    year: '2026',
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
    overview: [
      'Human–humanoid collaborative transportation requires the robot to stay balanced while following a human partner, adapt to unknown object dynamics, and maintain a comfortable physical interaction. This work develops a hierarchical control framework that couples high-level footstep planning with a low-level whole-body controller.',
      'At the planning layer, an Interaction Linear Inverted Pendulum (I-LIP) model, an admittance model, and an MPC formulation generate compliant, dynamically feasible footsteps. A stiffness modulation mechanism regulates the robot–object interaction, while an object-informed QP whole-body controller tracks the plan using the coupled humanoid–object dynamics.',
      'The framework was validated in MuJoCo and deployed on the Digit humanoid through a ROS 2 C++ pipeline. Real-world experiments include translation, turning, and combined motions with a 16 kg payload, all without a predefined desired trajectory.',
    ],
    highlights: [
      'Interaction Linear Inverted Pendulum (I-LIP) with admittance and MPC for compliant footstep planning',
      'Object-informed QP whole-body control with real-time stiffness modulation',
      'Efficiency metric linking compliance to human effort and robot balance',
      'ROS 2 C++ deployment with shared memory, motion capture, and force/torque sensing',
      'Real-world Digit experiments: translation, turning, and semi-circular co-transport',
    ],
    results: [
      { value: '16 kg', label: 'co-transport payload' },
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
    gallery: [
      {
        src: '/images/projects/transportation-framework.webp',
        alt: 'Control framework diagram showing MPC, I-LIP, admittance, and low-level QP blocks.',
        caption: 'Control architecture: high-level I-LIP planning, stiffness modulation, and low-level QP.',
      },
      {
        src: '/images/projects/transportation-icra.webp',
        alt: 'Simulation of the Digit humanoid tracking a desired trajectory while carrying a box.',
        caption: 'Compliant co-transport behavior in simulation (ICRA 2025).',
      },
    ],
    publications: [
      {
        label: 'Kumbhar, Kulkarni & Artemiadis — Autonomous Robots, 2026',
        href: 'https://doi.org/10.1007/s10514-026-10271-6',
      },
      {
        label: 'Kumbhar & Artemiadis — ICRA 2025',
        href: 'https://doi.org/10.1109/ICRA55743.2025.11128037',
      },
      {
        label: 'arXiv:2512.07819',
        href: 'https://arxiv.org/abs/2512.07819',
      },
    ],
    links: [
      { label: 'Journal paper', href: 'https://doi.org/10.1007/s10514-026-10271-6', icon: 'paper' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.07819', icon: 'paper' },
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
    status: 'Preprint',
    statusNote: 'arXiv 2026',
    detailLevel: 'full',
    categories: ['Locomotion', 'Perception'],
    tags: ['LiDAR', 'DSP map', 'MPC', 'WBC', 'Digit', 'ROS 2'],
    cover: '/images/projects/lidar-cover.webp',
    coverAlt: 'Simulation view of the Digit humanoid navigating around a moving U-shaped obstacle.',
    order: 5,
    platform: 'Agility Robotics Digit',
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
        label: 'Kumbhar & Artemiadis — arXiv:2610.17232, 2026',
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
    shortTitle: 'Shared Autonomy — Collision Safety',
    tagline: 'Leader/follower role switching for safe co-transportation around moving obstacles.',
    summary:
      'A shared-autonomy framework that lets a humanoid switch roles and adjust the human’s intended trajectory to avoid obstacles beyond the human’s view.',
    year: '2026',
    status: 'In preparation',
    detailLevel: 'bullets',
    categories: ['Human-Humanoid'],
    tags: ['Shared autonomy', 'Nonlinear MPC', 'Force estimation', 'LiDAR', 'Digit'],
    cover: '/images/projects/shared-autonomy-collision.webp',
    coverAlt:
      'LiDAR map and lab view of a human and Digit co-transporting an object with a dynamic obstacle highlighted.',
    featured: true,
    order: 2,
    platform: 'Agility Robotics Digit',
    bullets: [
      'Estimates the human’s intended object velocity from physical interaction forces.',
      'Switches the humanoid between leader and follower roles with a nonlinear MPC.',
      'Plans object motion to avoid moving obstacles outside the human’s field of view.',
      'Uses a unified low-level MPC-QP controller across both shared-autonomy modes.',
      'Validated in MuJoCo, with ongoing work on onboard LiDAR free-space prediction.',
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
      'A vision-language-guided shared-autonomy pipeline that interprets semantic intent and tracks task-relevant objects for physical collaboration.',
    year: '2026',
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
    bullets: [
      'Interprets natural-language task intent with a vision-language model.',
      'Associates 2D semantic detections with LiDAR points for 3D object localization.',
      'Tracks task-relevant objects with motion prediction and trimmed ICP.',
      'Periodically re-queries the vision-language model to verify or reacquire the target.',
      'Runs as a ROS 2 perception stack for the Digit humanoid.',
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
    title: 'Deep Reinforcement Learning-Based Locomotion Policy for the Digit Humanoid',
    shortTitle: 'Digit RL Locomotion',
    tagline: 'Learning symmetric gait behaviors for the Digit humanoid with PPO.',
    summary:
      'A reinforcement learning pipeline for Digit v3 standing and locomotion using mjlab, MuJoCo-Warp, and rsl_rl PPO.',
    year: '2026',
    status: 'In preparation',
    detailLevel: 'bullets',
    categories: ['Learning', 'Locomotion'],
    tags: ['Reinforcement learning', 'PPO', 'mjlab', 'MuJoCo-Warp', 'rsl_rl', 'Digit'],
    cover: '/images/projects/digit-rl.webp',
    coverAlt: 'The Digit humanoid standing in a lab with a researcher nearby.',
    featured: true,
    order: 3,
    platform: 'Agility Robotics Digit v3',
    bullets: [
      'Trains standing and locomotion policies for Digit v3 with PPO.',
      'Uses mjlab, MuJoCo-Warp, and rsl_rl for large-scale parallel simulation.',
      'Conditions the policy on a periodic gait clock for alternating swing and stance behavior.',
      'Includes a sim-to-real deployment path with external PD joint control.',
      'Supports a viser web viewer for live torque and tracking-error inspection.',
    ],
    stack: [
      'Reinforcement learning',
      'PPO',
      'rsl_rl',
      'mjlab',
      'MuJoCo-Warp',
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
    year: '2025–2026',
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
        label: 'Kumbhar, Kulkarni & Poulakakis — ICRA 2025',
        href: 'https://doi.org/10.1109/ICRA55743.2025.11128831',
      },
      {
        label: 'Kyriakopoulos et al. — Humanoids 2026, accepted',
        href: 'https://arxiv.org/abs/2611.10169',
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
    year: '2022',
    status: 'Published',
    statusNote: 'IMECE 2022',
    detailLevel: 'full',
    categories: ['Rehab'],
    tags: ['Exoskeleton', 'Gait rehabilitation', 'Lyapunov', 'dSPACE', 'PAC control'],
    cover: '/images/projects/exoskeleton-cover.webp',
    coverAlt: 'The lower-limb exoskeleton test rig in a lab with a white backdrop.',
    order: 7,
    platform: '7-DOF lower-limb exoskeleton',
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
        label: 'Kumbhar & Sangwan — IMECE 2022',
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
  {
    slug: 'handspring-motion-planning',
    title: 'Motion Planning of Handspring Maneuvers',
    shortTitle: 'Handspring Motion Planning',
    tagline: 'Constant-torque strategies for infinite handspring maneuvers of an acrobat robot.',
    summary:
      'Derived and validated an underactuated dynamic model of an acrobat robot and planned near-periodic handspring trajectories using constant-torque actuation.',
    year: '2023',
    status: 'Project',
    detailLevel: 'full',
    categories: ['Locomotion'],
    tags: ['Underactuated dynamics', 'Motion planning', 'Trajectory optimization', 'MATLAB'],
    cover: '/images/projects/handspring-cover.webp',
    coverAlt: 'The acrobat robot suspended from an overhead tethering rig in a lab.',
    order: 8,
    platform: 'Underactuated acrobat robot',
    overview: [
      'This project studied the dynamics and motion planning of an acrobat robot performing front handsprings. An underactuated dynamic model of the maneuver was derived and validated, and motion planning was used to obtain near-periodic trajectories using only constant-torque actuation during the cycle.',
      'A robust torque perturbation strategy enabled infinite continuous handsprings and tolerated a 20 ± 5% error margin in the acrobat’s initial configuration.',
    ],
    highlights: [
      'Underactuated dynamic model of a front handspring',
      'Near-periodic trajectories using constant-torque actuation',
      'Robust torque perturbation strategy for continuous motion',
      '20 ± 5% initial-configuration error margin',
    ],
    results: [
      { value: '20 ± 5%', label: 'initial-condition error margin' },
      { value: 'Infinite', label: 'continuous handsprings' },
      { value: 'Constant torque', label: 'actuation strategy' },
      { value: 'Underactuated', label: 'dynamic model' },
    ],
    stack: ['MATLAB', 'Dynamics', 'Trajectory optimization', 'Motion planning'],
    gallery: [
      {
        src: '/images/projects/handspring-cycle.webp',
        alt: 'Diagram of one handspring cycle with stance, flight, and landing phases.',
        caption: 'One handspring cycle: stance, flight, and landing phases.',
      },
      {
        src: '/images/projects/handspring-model.webp',
        alt: 'Schematic model of the acrobat robot with joint angles.',
        caption: 'Underactuated acrobat model used for motion planning.',
      },
    ],
  },
];

export const featuredProjects = projects
  .filter((project) => project.featured)
  .sort((a, b) => a.order - b.order);
