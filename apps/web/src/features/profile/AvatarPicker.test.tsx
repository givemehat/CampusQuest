import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import AvatarPicker from './AvatarPicker';
import {
  AVATAR_OPTIONS,
  DEFAULT_AVATAR_ID,
  getAvatarById,
  isValidAvatarId,
  readStoredAvatarId,
} from './avatars';

describe('AvatarPicker', () => {
  it('renders all 4 avatars with pixelated rendering and active state', () => {
    const html = renderToStaticMarkup(
      <AvatarPicker selectedId="coder" onSelect={() => undefined} />,
    );
    expect(html).toContain('role="radiogroup"');
    for (const option of AVATAR_OPTIONS) {
      expect(html).toContain(`Select ${option.name} avatar`);
    }
    expect(html).toContain('image-rendering:pixelated');
    expect(html).toContain('aria-checked="true"');
    expect(html).toContain('>Active<');
  });

  it('validates avatar IDs and falls back safely to default', () => {
    expect(isValidAvatarId('scholar')).toBe(true);
    expect(isValidAvatarId('unknown-id')).toBe(false);
    expect(getAvatarById('unknown-id').id).toBe(DEFAULT_AVATAR_ID);
    expect(readStoredAvatarId()).toBe(DEFAULT_AVATAR_ID);
  });
});
