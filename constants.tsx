
import { User, Team, SocialPost } from './types';

export const MOCK_USERS: User[] = [
  {
    id: '1',
    name: 'Aria Chen',
    role: 'Developer',
    skills: ['React', 'Three.js', 'Rust'],
    avatar: 'https://picsum.photos/seed/aria/200',
    bio: 'Building the next generation of spatial computing web apps.',
    projectsCount: 12,
    connections: 450
  },
  {
    id: '2',
    name: 'Julian Vance',
    role: 'Designer',
    skills: ['Figma', 'UI/UX', 'Interaction Design'],
    avatar: 'https://picsum.photos/seed/julian/200',
    bio: 'Minimalism is my religion. Design is my language.',
    projectsCount: 8,
    connections: 320
  },
  {
    id: '3',
    name: 'Sarah Kim',
    role: 'AI Engineer',
    skills: ['PyTorch', 'Gemini API', 'Python'],
    avatar: 'https://picsum.photos/seed/sarah/200',
    bio: 'Lover of LLMs and generative art.',
    projectsCount: 15,
    connections: 890
  },
  {
    id: '4',
    name: 'Marcus Thorne',
    role: 'Founder',
    skills: ['Strategy', 'Pitching', 'Leadership'],
    avatar: 'https://picsum.photos/seed/marcus/200',
    bio: 'Building sustainable fintech solutions for the unbanked.',
    projectsCount: 3,
    connections: 1200
  }
];

export const MOCK_TEAMS: Team[] = [
  {
    id: 't1',
    title: 'Project Lumina',
    description: 'A decentralized energy trading platform for smart cities using blockchain technology to optimize grid distribution.',
    tags: ['Blockchain', 'Sustainability', 'React'],
    members: [MOCK_USERS[3], MOCK_USERS[0]],
    neededRoles: ['Marketer', 'Designer'],
    image: 'https://picsum.photos/seed/lumina/400/250'
  },
  {
    id: 't2',
    title: 'MindMesh AI',
    description: 'Collaborative whiteboarding tool that generates real-time architectural diagrams from voice commands during meetings.',
    tags: ['AI', 'Productivity', 'Voice'],
    members: [MOCK_USERS[2]],
    neededRoles: ['Developer', 'Founder'],
    image: 'https://picsum.photos/seed/mindmesh/400/250'
  },
  {
    id: 't3',
    title: 'EcoStream',
    description: 'Smart water management system for urban gardening using IoT sensors and low-power mesh networks.',
    tags: ['IoT', 'GreenTech', 'Hardware'],
    members: [MOCK_USERS[1]],
    neededRoles: ['Developer', 'AI Engineer'],
    image: 'https://picsum.photos/seed/water/400/250'
  },
  {
    id: 't4',
    title: 'VR-Nexus',
    description: 'A social VR experience where students can build and explore physics-based sandboxes in real-time.',
    tags: ['VR', 'Education', 'Gaming'],
    members: [MOCK_USERS[0], MOCK_USERS[1]],
    neededRoles: ['Developer', 'Designer', 'Researcher'],
    image: 'https://picsum.photos/seed/vrspace/400/250'
  },
  {
    id: 't5',
    title: 'SkinDoc AI',
    description: 'Early detection system for common skin conditions using standard mobile camera photos and edge computing.',
    tags: ['Health', 'AI', 'Mobile'],
    members: [MOCK_USERS[2], MOCK_USERS[3]],
    neededRoles: ['Designer', 'Marketer'],
    image: 'https://picsum.photos/seed/health/400/250'
  },
  {
    id: 't6',
    title: 'DeFi Gate',
    description: 'Simplified cross-chain asset swaps with a heavy focus on user experience and safety for newcomers to crypto.',
    tags: ['Fintech', 'Blockchain', 'Security'],
    members: [MOCK_USERS[3]],
    neededRoles: ['Developer', 'Designer', 'Founder'],
    image: 'https://picsum.photos/seed/crypto/400/250'
  }
];

export const MOCK_POSTS: SocialPost[] = [
  {
    id: 'p1',
    author: MOCK_USERS[0],
    content: "Just shipped a new 3D portfolio using R3F. The web is moving beyond 2D, and I'm here for it! 🚀 #3D #WebDev",
    likes: 124,
    comments: 2,
    timestamp: '2h ago',
    commentList: [
      {
        id: 'c1',
        author: MOCK_USERS[1],
        content: 'Looks incredible! The performance is super smooth.',
        timestamp: '1h ago'
      },
      {
        id: 'c2',
        author: MOCK_USERS[2],
        content: 'Which library did you use for the post-processing effects?',
        timestamp: '45m ago'
      }
    ]
  },
  {
    id: 'p2',
    author: MOCK_USERS[2],
    content: "Anyone going to the Global AI Hackathon next weekend? Looking for a designer to join our squad! DM me.",
    likes: 45,
    comments: 1,
    timestamp: '5h ago',
    commentList: [
      {
        id: 'c3',
        author: MOCK_USERS[3],
        content: "I'm interested! Just sent you a message.",
        timestamp: '3h ago'
      }
    ]
  }
];
