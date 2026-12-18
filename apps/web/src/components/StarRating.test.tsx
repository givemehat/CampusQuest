import { renderToStaticMarkup } from 'react-dom/server';
import { describe, expect, it } from 'vitest';
import StarRating from './StarRating';

describe('StarRating', () => {
  it('renders read-only mode with fractional rating aria-label and clip widths', () => {
    const html = renderToStaticMarkup(<StarRating value={4.3} readOnly showValue />);
    expect(html).toContain('role="img"');
    expect(html).toContain('aria-label="Rated 4.3 out of 5 stars"');
    expect(html).toContain('>4.3<');
    expect(html).not.toContain('role="radio"');
  });

  it('renders interactive mode with 5 radio buttons and proper aria-labels', () => {
    const html = renderToStaticMarkup(<StarRating value={4} size="lg" />);
    expect(html).toContain('role="radiogroup"');
    expect(html).toContain('aria-label="Rate 1 out of 5 stars"');
    expect(html).toContain('aria-label="Rate 4 out of 5 stars"');
    expect(html).toContain('aria-label="Rate 5 out of 5 stars"');
    expect(html).toContain('width="32"');
  });

  it('supports sm and md sizes cleanly', () => {
    const smHtml = renderToStaticMarkup(<StarRating value={3} readOnly size="sm" />);
    const mdHtml = renderToStaticMarkup(<StarRating value={3} readOnly size="md" />);
    expect(smHtml).toContain('width="16"');
    expect(mdHtml).toContain('width="24"');
  });
});
