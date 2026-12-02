import type { Preview } from '@storybook/react-vite';
import '../src/styles/fonts.css';
import '../src/styles/tokens.css';
import '../src/styles/base.css';
import { TaqweemProvider } from '../src/provider/TaqweemProvider';
import type { Locale, Numerals, Theme } from 'taqweem-core';

const preview: Preview = {
  globalTypes: {
    theme: {
      description: 'Theme',
      toolbar: { title: 'Theme', icon: 'mirror', items: ['light', 'dark'], dynamicTitle: true },
    },
    locale: {
      description: 'Language',
      toolbar: {
        title: 'Language',
        icon: 'globe',
        items: [
          { value: 'en', title: 'English' },
          { value: 'ur', title: 'اردو' },
          { value: 'hi', title: 'हिन्दी' },
        ],
        dynamicTitle: true,
      },
    },
    numerals: {
      description: 'Digits',
      toolbar: { title: 'Digits', icon: 'listunordered', items: ['latin', 'native'], dynamicTitle: true },
    },
  },
  initialGlobals: { theme: 'light', locale: 'en', numerals: 'latin' },
  parameters: { layout: 'fullscreen' },
  decorators: [
    (Story, context) => {
      const { theme, locale, numerals } = context.globals as {
        theme: Theme; locale: Locale; numerals: Numerals;
      };
      const padded = context.parameters.layout !== 'fullscreen' || !context.parameters.bleed;
      return (
        <TaqweemProvider locale={locale} theme={theme} numerals={numerals}>
          <div style={{ minHeight: '100vh', padding: padded ? 16 : 0 }}>
            <Story />
          </div>
        </TaqweemProvider>
      );
    },
  ],
};

export default preview;
