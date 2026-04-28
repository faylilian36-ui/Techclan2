export type Role =
  | 'founder'
  | 'co-founder'
  | 'secretary'
  | 'backend-lead'
  | 'frontend-lead'
  | 'backend-dev'
  | 'frontend-dev'
  | 'media'
  | 'guest';

export interface User {
  id: string;
  name: string;
  role: Role;
  title: string;
  avatar_url: string;
  bio: string;
  quote?: string;
  featured?: boolean;
}

export const teamMembers: User[] = [
  {
    id: '1',
    name: 'Gregory Steve',
    role: 'founder',
    title: 'Founder',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Gregory&backgroundColor=b6e3f4',
    bio: 'Gregory is a visionary technologist and serial builder who founded TechClan to transform how students engage with technology on campus. With a deep passion for innovation and real-world engineering, he has guided the community from a small group of enthusiasts into a powerhouse of campus tech talent. His leadership philosophy centers on building with purpose — shipping real products that solve real problems.',
    quote: 'We are not waiting for the future — we are building it on campus.',
    featured: true,
  },
  {
    id: '2',
    name: 'Lenox',
    role: 'co-founder',
    title: 'Co-Founder',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Lenox&backgroundColor=c0aede',
    bio: 'Lenox co-founded TechClan with a focus on strategy and operations. He oversees project pipelines and ensures the community stays aligned with its core mission.',
  },
  {
    id: '3',
    name: 'Annie',
    role: 'secretary',
    title: 'Secretary',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Annie&backgroundColor=ffd5dc',
    bio: 'Annie keeps TechClan organized and running efficiently. She manages meeting minutes, tracks activity logs, and ensures clear communication across the team.',
  },
  {
    id: '4',
    name: 'Joseph',
    role: 'frontend-lead',
    title: 'Frontend Lead',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Joseph&backgroundColor=d1f0c2',
    bio: 'Joseph leads the frontend team with a strong eye for UI/UX. He champions component-driven development and maintains the design system.',
  },
  {
    id: '5',
    name: 'Ian',
    role: 'backend-lead',
    title: 'Backend Lead',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Ian&backgroundColor=b6e3f4',
    bio: 'Ian architects the backend systems powering TechClan projects. He ensures scalability, security, and clean API design across all platforms.',
  },
  {
    id: '6',
    name: 'Cynthia',
    role: 'backend-dev',
    title: 'Assistant Backend',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Cynthia&backgroundColor=ffd5dc',
    bio: 'Cynthia assists Ian in building robust server-side logic and database integrations. She specializes in API development and data modeling.',
  },
  {
    id: '7',
    name: 'Chloe',
    role: 'frontend-dev',
    title: 'Frontend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Chloe&backgroundColor=c0aede',
    bio: 'Chloe crafts beautiful, interactive UI components with attention to accessibility and performance optimization.',
  },
  {
    id: '8',
    name: 'Lane',
    role: 'frontend-dev',
    title: 'Frontend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Lane&backgroundColor=d1f0c2',
    bio: 'Lane focuses on responsive layouts and cross-browser compatibility, ensuring great experiences on every device.',
  },
  {
    id: '9',
    name: 'Charles',
    role: 'backend-dev',
    title: 'Backend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Charles&backgroundColor=b6e3f4',
    bio: 'Charles builds and maintains core backend services, focusing on database optimization and server performance.',
  },
  {
    id: '10',
    name: 'Sandie',
    role: 'frontend-dev',
    title: 'Frontend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Sandie&backgroundColor=ffd5dc',
    bio: 'Sandie brings designs to life with clean, maintainable code and smooth animations that delight users.',
  },
  {
    id: '11',
    name: 'Innocent',
    role: 'media',
    title: 'Media',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Innocent&backgroundColor=c0aede',
    bio: 'Innocent handles TechClan\'s digital media presence — from photography to graphic design and social content creation.',
  },
  {
    id: '12',
    name: 'Warren',
    role: 'backend-dev',
    title: 'Backend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Warren&backgroundColor=d1f0c2',
    bio: 'Warren specializes in cloud infrastructure and DevOps, keeping TechClan\'s deployment pipelines fast and reliable.',
  },
  {
    id: '13',
    name: 'Caleb',
    role: 'frontend-dev',
    title: 'Frontend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Caleb&backgroundColor=b6e3f4',
    bio: 'Caleb architects the frontend codebase with clean component structures and modern React patterns.',
  },
  {
    id: '14',
    name: 'Cyprian',
    role: 'backend-dev',
    title: 'Backend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Cyprian&backgroundColor=ffd5dc',
    bio: 'Cyprian builds secure authentication systems and RESTful APIs that power TechClan\'s applications.',
  },
  {
    id: '15',
    name: 'Cacciatore',
    role: 'backend-dev',
    title: 'Backend Developer',
    avatar_url: 'https://api.dicebear.com/9.x/avataaars/svg?seed=Cacciatore&backgroundColor=c0aede',
    bio: 'Cacciatore focuses on real-time systems and WebSocket integrations, bringing live features to TechClan products.',
  },
];

export const loginRoles = [
  { label: 'Founder', value: 'founder' },
  { label: 'Co-Founder', value: 'co-founder' },
  { label: 'Secretary', value: 'secretary' },
  { label: 'Backend Lead', value: 'backend-lead' },
  { label: 'Frontend Lead', value: 'frontend-lead' },
  { label: 'Backend Dev', value: 'backend-dev' },
  { label: 'Guest', value: 'guest' },
] as const;
