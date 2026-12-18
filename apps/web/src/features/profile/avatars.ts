import coderAvatar from '../../../../../assets/sprites/avatars/coder.png';
import explorerAvatar from '../../../../../assets/sprites/avatars/explorer.png';
import nightOwlAvatar from '../../../../../assets/sprites/avatars/night-owl.png';
import scholarAvatar from '../../../../../assets/sprites/avatars/scholar.png';

export type AvatarId = 'explorer' | 'coder' | 'scholar' | 'night-owl';

export interface AvatarOption {
  id: AvatarId;
  name: string;
  title: string;
  src: string;
}

export const AVATAR_STORAGE_KEY = 'campusquest.profile.avatar';

const DEFAULT_AVATAR: AvatarOption = {
  id: 'explorer',
  name: 'Explorer',
  title: 'Trailblazing fresher',
  src: explorerAvatar,
};

export const AVATAR_OPTIONS: readonly AvatarOption[] = [
  DEFAULT_AVATAR,
  {
    id: 'coder',
    name: 'Coder',
    title: 'Late-night debugger',
    src: coderAvatar,
  },
  {
    id: 'scholar',
    name: 'Scholar',
    title: 'Library regular',
    src: scholarAvatar,
  },
  {
    id: 'night-owl',
    name: 'Night Owl',
    title: 'Canteen & midnight quests',
    src: nightOwlAvatar,
  },
];

export const DEFAULT_AVATAR_ID: AvatarId = 'explorer';

export function isValidAvatarId(value: string | null | undefined): value is AvatarId {
  return AVATAR_OPTIONS.some((avatar) => avatar.id === value);
}

export function getAvatarById(id: string | null | undefined): AvatarOption {
  return AVATAR_OPTIONS.find((avatar) => avatar.id === id) ?? DEFAULT_AVATAR;
}

export function readStoredAvatarId(): AvatarId {
  if (typeof window === 'undefined') {
    return DEFAULT_AVATAR_ID;
  }
  try {
    const stored = window.localStorage.getItem(AVATAR_STORAGE_KEY);
    return isValidAvatarId(stored) ? stored : DEFAULT_AVATAR_ID;
  } catch {
    return DEFAULT_AVATAR_ID;
  }
}

export function writeStoredAvatarId(avatarId: AvatarId): void {
  if (typeof window === 'undefined') {
    return;
  }
  try {
    window.localStorage.setItem(AVATAR_STORAGE_KEY, avatarId);
  } catch {
    // Ignore storage quota / privacy mode errors
  }
}
