import { render } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { TaqweemProvider } from '../../provider/TaqweemProvider';
import { DateBadge } from './DateBadge';

describe('DateBadge', () => {
  itFollowsTheConvention('DateBadge', DateBadge, { day: 12 }, 'tq-date-badge');

  it('shows the day and the label', () => {
    const { container } = render(<DateBadge day={12} label="Rabiʻ I" />);
    expect(container.querySelector('.tq-date-badge__day')).toHaveTextContent('12');
    expect(container.querySelector('.tq-date-badge__label')).toHaveTextContent('Rabiʻ I');
  });

  it('shows no label element without a label', () => {
    const { container } = render(<DateBadge day={1} />);
    expect(container.querySelector('.tq-date-badge__label')).toBeNull();
  });

  it('prints the day in Urdu digits when numerals are native', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" numerals="native" theme="light"><DateBadge day={27} /></TaqweemProvider>,
    );
    expect(container.querySelector('.tq-date-badge__day')).toHaveTextContent('۲۷');
  });
});
