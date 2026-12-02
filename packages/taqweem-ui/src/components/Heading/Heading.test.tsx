import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { Heading } from './Heading';

describe('Heading', () => {
  itFollowsTheConvention('Heading', Heading, { children: 'Ramadan' }, 'tq-heading');

  it('renders h2 by default and the chosen level otherwise', () => {
    render(<><Heading>two</Heading><Heading level={3}>three</Heading></>);
    expect(screen.getByRole('heading', { name: 'two', level: 2 })).toBeInTheDocument();
    expect(screen.getByRole('heading', { name: 'three', level: 3 })).toBeInTheDocument();
  });

  it('applies the size class, xl by default', () => {
    render(<><Heading>a</Heading><Heading size="md">b</Heading></>);
    expect(screen.getByText('a')).toHaveClass('tq-heading--xl');
    expect(screen.getByText('b')).toHaveClass('tq-heading--md');
  });

  it('marks an Urdu heading as Urdu and right to left', () => {
    render(<Heading lang="ur">رمضان</Heading>);
    const el = screen.getByText('رمضان');
    expect(el).toHaveAttribute('lang', 'ur');
    expect(el).toHaveAttribute('dir', 'rtl');
  });
});
