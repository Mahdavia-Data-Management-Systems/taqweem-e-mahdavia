import data from './tokens.json';

/** Every design token, per theme, as plain values: colours as strings and
 *  sizes as numbers of pixels (durations in milliseconds).
 *  tokens.json is the source of truth; the web stylesheet
 *  (taqweem-ui/src/styles/tokens.css) is generated from it by `npm run tokens`. */
export const tokens = data;

export type Tokens = typeof data;
export type ThemeTokens = Tokens['themes']['light'];
export type BaseTokens = Tokens['base'];
