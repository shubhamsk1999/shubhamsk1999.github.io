export type PublicationType = 'Journal' | 'Conference' | 'Preprint';
export type PublicationStatus = 'Published' | 'Accepted' | 'Preprint' | 'Under review' | 'In preparation';

export type PublicationLink = {
  label: string;
  href: string;
};

export type Publication = {
  id: string;
  title: string;
  authors: string;
  venue: string;
  year: string;
  type: PublicationType;
  status: PublicationStatus;
  links: PublicationLink[];
  note?: string;
};

export const publications: Publication[] = [
  {
    id: 'auton-robots-2026',
    title:
      'Efficient and compliant control framework for versatile human–humanoid collaborative transportation',
    authors: 'S. S. Kumbhar, A. M. Kulkarni, and P. Artemiadis',
    venue: 'Autonomous Robots, 50(4)',
    year: '2026',
    type: 'Journal',
    status: 'Published',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1007/s10514-026-10271-6' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.07819' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=VeCh9ycYWWA' },
    ],
  },
  {
    id: 'jirs-2026',
    title:
      'Toward seamless physical human–humanoid interaction: Insights from control, intent, and modeling with a vision for what comes next',
    authors: 'G. A. Cardona, S. S. Kumbhar, and P. Artemiadis',
    venue: 'Journal of Intelligent & Robotic Systems, vol. 112, art. 69',
    year: '2026',
    type: 'Journal',
    status: 'Published',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1007/s10846-026-02401-0' },
      { label: 'arXiv', href: 'https://arxiv.org/abs/2512.07765' },
    ],
    note: 'Open access',
  },
  {
    id: 'humanoids-2026',
    title:
      'Capturability-aware footstep planning in cluttered environments: A recursively feasible sequential MPC on axis-aligned safe corridors',
    authors:
      'A. Kyriakopoulos, S. S. Kumbhar, K. S. Narkhede, A. M. Kulkarni, and I. Poulakakis',
    venue: 'IEEE-RAS International Conference on Humanoid Robots (Humanoids)',
    year: '2026',
    type: 'Conference',
    status: 'Accepted',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2611.10169' }],
  },
  {
    id: 'lidar-navigation-2026',
    title:
      'LiDAR-based humanoid navigation in dynamic, non-convex environments via spatio-temporal safe corridors',
    authors: 'S. S. Kumbhar and P. Artemiadis',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    year: '2026',
    type: 'Journal',
    status: 'Under review',
    links: [{ label: 'arXiv', href: 'https://arxiv.org/abs/2610.17232' }],
  },
  {
    id: 'icra-2025-capturability',
    title:
      'Finite-step capturability and recursive feasibility for bipedal walking in constrained regions',
    authors: 'S. S. Kumbhar, A. M. Kulkarni, and I. Poulakakis',
    venue: 'IEEE International Conference on Robotics and Automation (ICRA), pp. 397–403',
    year: '2025',
    type: 'Conference',
    status: 'Published',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/ICRA55743.2025.11128831' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=-sNLIdm81gE' },
    ],
  },
  {
    id: 'icra-2025-mpcqp',
    title:
      'MPC-QP-based control framework for compliant behavior of humanoid robots in physical collaboration with humans',
    authors: 'S. S. Kumbhar and P. Artemiadis',
    venue: 'IEEE International Conference on Robotics and Automation (ICRA), pp. 14714–14720',
    year: '2025',
    type: 'Conference',
    status: 'Published',
    links: [
      { label: 'DOI', href: 'https://doi.org/10.1109/ICRA55743.2025.11128037' },
      { label: 'Video', href: 'https://www.youtube.com/watch?v=IWNRkgJ09hc' },
    ],
  },
  {
    id: 'imece-2022',
    title: 'Adaptive assist as needed control strategy for a lower limb exoskeleton',
    authors: 'S. S. Kumbhar and V. Sangwan',
    venue:
      'ASME International Mechanical Engineering Congress and Exposition (IMECE 2022), Columbus, OH',
    year: '2022',
    type: 'Conference',
    status: 'Published',
    links: [
      {
        label: 'Paper',
        href: 'https://asmedigitalcollection.asme.org/IMECE/proceedings-abstract/IMECE2022/86663/1156966',
      },
    ],
  },
  {
    id: 'ecc-2027',
    title:
      'Closed-loop recursive feasibility of LIP-based bipedal locomotion in constrained regions',
    authors: 'S. S. Kumbhar, K. S. Narkhede, and I. Poulakakis',
    venue: 'European Control Conference (ECC)',
    year: '2027',
    type: 'Conference',
    status: 'Under review',
    links: [],
  },
  {
    id: 'vision-free-locomotion-2027',
    title:
      'Vision-Free Humanoid Locomotion and Static-Obstacle Navigation via Proprioceptive Compliant Interaction',
    authors: 'S. S. Kumbhar and P. Artemiadis',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    year: '2027',
    type: 'Journal',
    status: 'In preparation',
    links: [],
  },
  {
    id: 'shared-autonomy-ral-2027',
    title:
      'Shared autonomy for safe human–humanoid co-transportation in dynamic environments',
    authors: 'S. S. Kumbhar and P. Artemiadis',
    venue: 'IEEE Robotics and Automation Letters (RA-L)',
    year: '2027',
    type: 'Journal',
    status: 'In preparation',
    links: [],
  },
];

function countByType(type: PublicationType) {
  const items = publications.filter((publication) => publication.type === type);
  const count = (...statuses: PublicationStatus[]) =>
    items.filter((publication) => statuses.includes(publication.status)).length;

  return {
    total: items.length,
    accepted: count('Published', 'Accepted'),
    underReview: count('Under review'),
    inPreparation: count('In preparation'),
  };
}

export const publicationCounts = {
  journals: countByType('Journal'),
  conferences: countByType('Conference'),
  total: publications.length,
};

export function sortPublications(items: Publication[]): Publication[] {
  const statusRank: Record<PublicationStatus, number> = {
    Published: 0,
    Accepted: 1,
    Preprint: 2,
    'Under review': 3,
    'In preparation': 4,
  };
  return [...items].sort((a, b) => {
    if (a.year !== b.year) return Number(b.year) - Number(a.year);
    return statusRank[a.status] - statusRank[b.status];
  });
}
