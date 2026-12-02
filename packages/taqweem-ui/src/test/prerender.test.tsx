// @vitest-environment node
import { renderToString } from 'react-dom/server';
import { TaqweemProvider } from '../provider/TaqweemProvider';
import { MonthScreen } from '../stories/MonthScreen.stories';

/* Next.js renders pages to HTML at build time, with no browser. Nothing in the
   system may touch window, document or matchMedia while rendering. */
describe('pre-rendering without a browser', () => {
  it('has no browser globals in this environment', () => {
    expect(typeof window).toBe('undefined');
    expect(typeof document).toBe('undefined');
  });

  it('renders the whole month screen in Urdu, with a sheet open, without throwing', () => {
    const html = renderToString(
      <TaqweemProvider locale="ur" theme="system" numerals="native">
        <MonthScreen initialSheetOpen />
      </TaqweemProvider>,
    );
    expect(html).toContain('dir="rtl"');
    expect(html).toContain('data-theme="light"');
    expect(html).toContain('role="dialog"');
    expect(html).toContain('role="grid"');
    expect(html).toContain('<nav class="tq-bottom-nav"');
  });

  it('renders in the dark theme in Hindi', () => {
    const html = renderToString(
      <TaqweemProvider locale="hi" theme="dark"><MonthScreen /></TaqweemProvider>,
    );
    expect(html).toContain('data-theme="dark"');
    expect(html).toContain('रबी-उल-अव्वल');
  });
});
