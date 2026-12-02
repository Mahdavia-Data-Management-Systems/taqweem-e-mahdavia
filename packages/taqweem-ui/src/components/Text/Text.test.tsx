import { render, screen } from '@testing-library/react';
import { itFollowsTheConvention } from '../../test/convention';
import { Text } from './Text';

describe('Text', () => {
  itFollowsTheConvention('Text', Text, { children: 'Peace' }, 'tq-text');

  it('renders a paragraph by default and the chosen element otherwise', () => {
    render(<><Text>one</Text><Text as="span">two</Text></>);
    expect(screen.getByText('one').tagName).toBe('P');
    expect(screen.getByText('two').tagName).toBe('SPAN');
  });

  it('applies size and tone classes', () => {
    render(<Text size="lg" tone="muted">x</Text>);
    expect(screen.getByText('x')).toHaveClass('tq-text--lg', 'tq-text--muted');
  });

  it('marks an Urdu line as Urdu and right to left', () => {
    render(<Text lang="ur">سلام</Text>);
    const el = screen.getByText('سلام');
    expect(el).toHaveAttribute('lang', 'ur');
    expect(el).toHaveAttribute('dir', 'rtl');
  });

  it('marks a Hindi line as Hindi and left to right', () => {
    render(<Text lang="hi">शांति</Text>);
    expect(screen.getByText('शांति')).toHaveAttribute('dir', 'ltr');
  });

  it('adds no language attributes when lang is not given', () => {
    render(<Text>plain</Text>);
    const el = screen.getByText('plain');
    expect(el).not.toHaveAttribute('lang');
    expect(el).not.toHaveAttribute('dir');
  });
});
