import type { KeyboardEvent } from 'react';
import RetroCard from '../../components/RetroCard';
import { AVATAR_OPTIONS, type AvatarId } from './avatars';

export interface AvatarPickerProps {
  selectedId: AvatarId;
  onSelect: (avatarId: AvatarId) => void;
}

export default function AvatarPicker({ selectedId, onSelect }: AvatarPickerProps) {
  const handleKeyDown = (event: KeyboardEvent<HTMLButtonElement>, index: number) => {
    let nextIndex: number | null = null;
    if (event.key === 'ArrowRight' || event.key === 'ArrowDown') {
      nextIndex = (index + 1) % AVATAR_OPTIONS.length;
    } else if (event.key === 'ArrowLeft' || event.key === 'ArrowUp') {
      nextIndex = (index - 1 + AVATAR_OPTIONS.length) % AVATAR_OPTIONS.length;
    } else if (event.key === 'Home') {
      nextIndex = 0;
    } else if (event.key === 'End') {
      nextIndex = AVATAR_OPTIONS.length - 1;
    }

    if (nextIndex !== null) {
      const nextOption = AVATAR_OPTIONS[nextIndex];
      if (!nextOption) {
        return;
      }
      event.preventDefault();
      onSelect(nextOption.id);
      const group = event.currentTarget.closest('[role="radiogroup"]');
      const nextButton = group?.querySelectorAll<HTMLButtonElement>('[role="radio"]')[nextIndex];
      nextButton?.focus();
    }
  };

  return (
    <RetroCard className="mt-6">
      <div className="flex flex-wrap items-center justify-between gap-2">
        <h3 className="text-gold-xp">Choose Explorer Avatar</h3>
        <span className="text-xs text-muted">16×16 Pixel Identity</span>
      </div>
      <div
        role="radiogroup"
        aria-label="Choose your 8-bit explorer avatar"
        className="mt-4 grid grid-cols-2 gap-3 sm:grid-cols-4"
      >
        {AVATAR_OPTIONS.map((avatar, index) => {
          const isSelected = avatar.id === selectedId;
          return (
            <button
              key={avatar.id}
              type="button"
              role="radio"
              aria-checked={isSelected}
              aria-label={`Select ${avatar.name} avatar`}
              onClick={() => onSelect(avatar.id)}
              onKeyDown={(event) => handleKeyDown(event, index)}
              className={[
                'flex cursor-pointer flex-col items-center gap-2 border-2 p-3 text-center transition-transform hover:-translate-y-0.5',
                isSelected
                  ? 'border-gold-xp bg-[color-mix(in_srgb,var(--gold-xp)_14%,var(--card))] shadow-sm'
                  : 'border-pixel bg-surface',
              ].join(' ')}
            >
              <img
                src={avatar.src}
                alt={avatar.name}
                width={64}
                height={64}
                style={{ imageRendering: 'pixelated' }}
                className="sprite h-16 w-16"
              />
              <span className="font-pixel text-[11px] text-ink">{avatar.name}</span>
              <span className="text-xs text-muted">{avatar.title}</span>
              {isSelected && (
                <span className="nes-badge is-warning text-[10px]">
                  <span className="is-primary">Active</span>
                </span>
              )}
            </button>
          );
        })}
      </div>
    </RetroCard>
  );
}
