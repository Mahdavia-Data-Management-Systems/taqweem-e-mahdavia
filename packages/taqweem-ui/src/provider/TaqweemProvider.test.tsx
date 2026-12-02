import { act, render, screen } from '@testing-library/react';
import { renderToString } from 'react-dom/server';
import { TaqweemProvider } from './TaqweemProvider';
import { useTaqweem } from './context';

function Probe() {
  const t = useTaqweem();
  return (
    <output data-testid="probe">
      {[t.locale, t.dir, t.theme, t.numerals, t.ornament.edge, t.ornament.emblem, t.formatNumber(9)].join('|')}
    </output>
  );
}

function mockMatchMedia(dark: boolean) {
  const listeners = new Set<(e: { matches: boolean }) => void>();
  const mql = {
    matches: dark,
    media: '(prefers-color-scheme: dark)',
    addEventListener: (_: string, l: (e: { matches: boolean }) => void) => listeners.add(l),
    removeEventListener: (_: string, l: (e: { matches: boolean }) => void) => listeners.delete(l),
  };
  vi.stubGlobal('matchMedia', vi.fn(() => mql));
  return {
    set(next: boolean) {
      mql.matches = next;
      listeners.forEach((l) => l({ matches: next }));
    },
  };
}

afterEach(() => vi.unstubAllGlobals());

describe('TaqweemProvider', () => {
  it('sets language, direction and theme on its root for Urdu dark', () => {
    const { container } = render(
      <TaqweemProvider locale="ur" theme="dark" numerals="native"><Probe /></TaqweemProvider>,
    );
    const root = container.firstElementChild!;
    expect(root).toHaveClass('tq-root');
    expect(root).toHaveAttribute('lang', 'ur');
    expect(root).toHaveAttribute('dir', 'rtl');
    expect(root).toHaveAttribute('data-theme', 'dark');
    expect(screen.getByTestId('probe')).toHaveTextContent('ur|rtl|dark|native|scallop|crescent|۹');
  });

  it('gives the light theme the zigzag edge and star emblem', () => {
    render(<TaqweemProvider locale="hi" theme="light"><Probe /></TaqweemProvider>);
    expect(screen.getByTestId('probe')).toHaveTextContent('hi|ltr|light|latin|zigzag|star|9');
  });

  it('merges a className onto the root', () => {
    const { container } = render(<TaqweemProvider className="app"><Probe /></TaqweemProvider>);
    expect(container.firstElementChild).toHaveClass('tq-root', 'app');
  });

  it('follows the system colour scheme when theme is system, and tracks changes', () => {
    const media = mockMatchMedia(true);
    const { container } = render(<TaqweemProvider theme="system"><Probe /></TaqweemProvider>);
    expect(container.firstElementChild).toHaveAttribute('data-theme', 'dark');
    act(() => media.set(false));
    expect(container.firstElementChild).toHaveAttribute('data-theme', 'light');
  });

  it('defaults to the system setting', () => {
    mockMatchMedia(true);
    const { container } = render(<TaqweemProvider><Probe /></TaqweemProvider>);
    expect(container.firstElementChild).toHaveAttribute('data-theme', 'dark');
  });

  it('pre-renders without a browser colour-scheme API, as the light theme', () => {
    vi.stubGlobal('matchMedia', undefined);
    const html = renderToString(<TaqweemProvider theme="system"><Probe /></TaqweemProvider>);
    expect(html).toContain('data-theme="light"');
  });
});

describe('useTaqweem without a provider', () => {
  it('falls back to English, left to right, light, Latin digits', () => {
    render(<Probe />);
    expect(screen.getByTestId('probe')).toHaveTextContent('en|ltr|light|latin|zigzag|star|9');
  });
});
