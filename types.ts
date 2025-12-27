
export type Role = 'Developer' | 'Designer' | 'Founder' | 'Marketer' | 'Researcher' | 'AI Engineer';

export interface User {
  id: string;
  name: string;
  role: Role;
  skills: string[];
  avatar: string;
  bio: string;
  projectsCount: number;
  connections: number;
}

export interface Team {
  id: string;
  title: string;
  description: string;
  tags: string[];
  members: User[];
  neededRoles: Role[];
  image: string;
}

export interface PostComment {
  id: string;
  author: User;
  content: string;
  timestamp: string;
}

export interface SocialPost {
  id: string;
  author: User;
  content: string;
  likes: number;
  comments: number;
  timestamp: string;
  commentList?: PostComment[];
  media?: { url: string; type: 'image' | 'video' }[];
}
