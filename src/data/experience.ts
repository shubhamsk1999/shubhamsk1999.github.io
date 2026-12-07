// Preserved for a future dedicated Experience page.

export const experience = [
  {
    period: 'Nov 2025 – Present',
    title: 'Collaborative Lifting and Locomotion using Deep Reinforcement Learning',
    org: 'HORC Lab, University of Delaware · Ph.D. Thesis',
    points: [
      'Developing RL policies for the Digit humanoid to collaborate with a human on lifting tasks under substantial variation in object inertial properties.',
      'Configured simulated environments with Digit and an object, and collected human–human collaboration data for modeling.',
    ],
  },
  {
    period: 'Dec 2025 – Present',
    title: 'Shared Autonomy for Safe Human–Humanoid Co-Transportation',
    org: 'HORC Lab, University of Delaware · Ph.D. Thesis',
    points: [
      'Developing a framework that switches the humanoid between leader and follower roles to adjust the human’s intended trajectory around obstacles beyond their view.',
      'Implemented force-based human intent estimation, a nonlinear MPC for autonomy switching, and a unified low-level MPC-QP controller.',
      'Built a vision-language (Qwen3-VL) and LiDAR perception stack for semantic intent and 3D object tracking.',
      'Working toward onboard LiDAR-based free-space prediction for faster high-level planning.',
    ],
  },
  {
    period: 'Sept 2023 – Sept 2025',
    title: 'Physical Human–Humanoid Collaboration',
    org: 'HORC Lab, University of Delaware · Ph.D. Thesis',
    points: [
      'Developed a hierarchical MPC-QP control framework for physical human–humanoid co-transportation, validated on the physical Digit platform with loads up to 16 kg.',
      'Designed the Interaction Linear Inverted Pendulum (I-LIP) with an admittance model for compliant footstep planning, plus an object-informed QP whole-body controller.',
      'Introduced an efficiency metric showing how compliance improves human efficiency and robot balance.',
      'Built a ROS 2 C++ deployment pipeline with shared memory, motion capture, and force/torque sensing.',
    ],
  },
  {
    period: 'Dec 2022 – Dec 2023',
    title: 'Bipedal Navigation in Cluttered Spaces using the Capturability Framework',
    org: 'DRAIL Lab, University of Delaware · Research',
    points: [
      'Derived N-step capture regions for the Linear Inverted Pendulum under asymmetric reachability constraints.',
      'Designed a recursively feasible MPC for safe footstep planning in constrained environments, with capturability-aware switching between safe corridors.',
      'Established sufficient conditions for recursive feasibility of the full MPC–QP loop using control barrier functions.',
    ],
  },
  {
    period: '2019 – 2022',
    title: 'Undergraduate Research — Lower-Limb Exoskeleton for Gait Rehabilitation',
    org: 'INDUS Lab, IIT Bombay · Advisor: Prof. Vivek Sangwan',
    points: [
      'Designed and manufactured a 7-DOF lower-limb exoskeleton for gait rehabilitation of stroke patients.',
      'Implemented PD control on a dSPACE MicroLabBox and an adaptive assist-as-needed controller derived using Lyapunov theory.',
      'Estimated human joint torques from exoskeleton pose and force/torque measurements.',
      'Published the work at IMECE 2022 and received the Undergraduate Research Award at IIT Bombay.',
    ],
  },
];

export const leadership = [
  {
    title: 'Robotics Graduate Student Organization (RGSO)',
    role: 'President · Vice President · Treasurer · Founding member',
    period: 'Oct 2023 – Present',
    points: [
      'Led an industry panel with the UD Career Center, securing speakers from NVIDIA, Persona AI, and universities.',
      'Directed AeroQuest, a hands-on drone project for students covering ROS, control, simulation, and estimation.',
      'Managed a weekly seminar series in collaboration with the Center for Autonomous and Robotic Systems (CARS).',
    ],
  },
  {
    title: 'Mentorship',
    role: 'MS and undergraduate researchers',
    period: '2024 – 2025',
    points: [
      'Human intent prediction: designed an EKF to estimate the leader’s intention in physical human–humanoid interaction.',
      'Motion and force/torque data collection: developed C++ calibration and ROS 2 data-collection nodes for ATI sensors and motion capture.',
      'Passive wrists and object for Digit: supported the design and fabrication of a custom object with force/torque sensing.',
    ],
  },
];
