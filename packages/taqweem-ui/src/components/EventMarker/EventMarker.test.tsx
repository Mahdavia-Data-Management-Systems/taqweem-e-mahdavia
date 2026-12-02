import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { EventMarker } from './EventMarker';

describe('EventMarker', () => {
  itFollowsTheConvention('EventMarker', EventMarker, {}, 'tq-event-marker');

  it('is decorative, terracotta and diamond-shaped by default', () => {
    const { container } = render(<EventMarker />);
    const el = container.firstElementChild!;
    expect(el).toHaveAttribute('aria-hidden', 'true');
    expect(el).toHaveClass('tq-event-marker--terracotta', 'tq-event-marker--diamond');
  });

  it.each(['gold', 'teal', 'terracotta', 'indigo', 'rose'] as const)('applies the %s tone', (tone) => {
    const { container } = render(<EventMarker tone={tone} />);
    expect(container.firstElementChild).toHaveClass(`tq-event-marker--${tone}`);
  });

  it('can be a dot', () => {
    const { container } = render(<EventMarker shape="dot" />);
    expect(container.firstElementChild).toHaveClass('tq-event-marker--dot');
  });
});
