// Research experience shown on the Experience page.

export const experience = [
  {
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
  {
    period: 'Nov 2025 – Present',
    title: 'LiDAR-Based Navigation & Shared Autonomy for Human–Humanoid Teams',
    org: 'HORC Lab, University of Delaware · Ph.D. Researcher · Advisor: Dr. Panagiotis Artemiadis',
    points: [
      'Built a LiDAR perception pipeline for Digit that constructs spatio-temporal safe corridors (convex polytopes) from particle-based maps of dynamic, cluttered environments.',
      'Applied these constraints to standalone humanoid navigation around and inside moving non-convex obstacles, reaching 96% success in simulation and remaining robust to noise, delays, and pushes.',
      'Extended the constraints to a shared-autonomy MPC planner for co-transportation: Digit switches from active follower to leader to avoid obstacles outside the human’s field of view; validated on hardware.',
      'Integrated a Qwen3-VL pipeline with LiDAR object tracking in ROS 2 for semantic leader-intent recognition, enabling Digit to take navigation leadership from the human; validated in experiments.',
    ],
  },
  {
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
  {
    period: 'Dec 2022 – Dec 2023',
    title: 'Bipedal Navigation in Cluttered Spaces using the Capturability Framework',
    org: 'DRAIL Lab, University of Delaware · Research Assistant · Advisor: Dr. Ioannis Poulakakis',
    points: [
      'Derived N-step capture regions for the LIP under asymmetric reachability constraints and designed a recursively feasible sequential MPC for footstep planning in constrained regions.',
      'Introduced capturability-aware switching between obstacle-free corridors and used control barrier functions in the QP to establish closed-loop recursive feasibility.',
      'Validated the framework in MuJoCo on Digit, including turning motions.',
    ],
  },
  {
    period: 'Dec 2019 – Jun 2022',
    title: 'Explorations on Mobility Using Limbs: Exoskeletons and Acrobatic Robots',
    org: 'INDUS Lab, IIT Bombay · Undergraduate and Master’s Researcher · Advisor: Dr. Vivek Sangwan',
    points: [
      'Designed, built, and controlled a 7-DOF lower-limb exoskeleton; designed a novel adaptive assist-as-needed controller using Lyapunov analysis.',
      'Planned near-periodic acrobot handspring motions and designed a torque-switching strategy that increased the solution space sixfold.',
      'Published the exoskeleton work at IMECE 2022.',
    ],
  },
];
