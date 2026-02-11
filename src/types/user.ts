// User-related TypeScript types

export interface UserStats {
  followers: number;
  following: number;
  posts: number;
}

export interface UserProfile {
  id: string;
  name: string;
  username: string;
  avatarUrl: string;
  bio?: string;
  stats: UserStats;
  isFollowing?: boolean;
  isOwnProfile?: boolean;
  website?: string;
  location?: string;
  joinedDate?: string;
}

export interface UserProfileAction {
  onFollow?: () => void;
  onMessage?: () => void;
  onEditProfile?: () => void;
  onFollowersClick?: () => void;
  onFollowingClick?: () => void;
  onPostsClick?: () => void;
}
