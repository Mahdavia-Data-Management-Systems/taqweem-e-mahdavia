import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { AppBar } from './AppBar';

describe('AppBar', () => {
  itFollowsTheConvention('AppBar', AppBar, { title: 'Taqweem' }, 'tq-app-bar');

  it('is the page banner', () => {
    render(<AppBar title="Taqweem" />);
    expect(screen.getByRole('banner')).toHaveTextContent('Taqweem');
  });

  it('renders start, title and end in that order', () => {
    render(
      <AppBar
        title="Taqweem"
        start={<button type="button">Menu</button>}
        end={<button type="button">Search</button>}
      />,
    );
    const banner = screen.getByRole('banner');
    const order = [...banner.querySelectorAll('.tq-app-bar__start, .tq-app-bar__title, .tq-app-bar__end')]
      .map((el) => el.textContent);
    expect(order).toEqual(['Menu', 'Taqweem', 'Search']);
  });

  it('keeps the title centred by rendering empty side slots', () => {
    const { container } = render(<AppBar title="Taqweem" />);
    expect(container.querySelector('.tq-app-bar__start')).not.toBeNull();
    expect(container.querySelector('.tq-app-bar__end')).not.toBeNull();
  });

  it('has no band by default and shows one when asked', () => {
    const plain = render(<AppBar title="Taqweem" />);
    expect(plain.container.querySelector('.tq-pattern-band')).toBeNull();
    plain.unmount();
    const banded = render(<AppBar title="Taqweem" band />);
    expect(banded.container.querySelector('.tq-pattern-band')).not.toBeNull();
  });
});
