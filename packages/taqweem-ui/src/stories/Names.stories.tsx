import type { Meta, StoryObj } from '@storybook/react-vite';
import { GREGORIAN_MONTHS, HIJRI_MONTHS, WEEKDAYS, WEEKDAYS_SHORT } from 'taqweem-core';
import type { Locale } from 'taqweem-core';

const locales: Locale[] = ['en', 'ur', 'hi'];
const lists = [
  { title: 'Hijri months', names: HIJRI_MONTHS },
  { title: 'Gregorian months', names: GREGORIAN_MONTHS },
  { title: 'Weekdays', names: WEEKDAYS },
  { title: 'Weekdays, short', names: WEEKDAYS_SHORT },
];

/** Every name the system ships, side by side, so spellings can be reviewed. */
function NamesPage() {
  return (
    <div style={{ display: 'grid', gap: 32 }}>
      {lists.map(({ title, names }) => (
        <table key={title} dir="ltr" style={{ borderCollapse: 'collapse', inlineSize: '100%', maxInlineSize: 640 }}>
          <caption style={{ textAlign: 'start', fontFamily: '"Marcellus", serif', fontSize: 22, paddingBlockEnd: 8 }}>
            {title}
          </caption>
          <thead>
            <tr>
              <th style={{ textAlign: 'start', inlineSize: 40 }}>#</th>
              <th style={{ textAlign: 'start' }}>English</th>
              <th style={{ textAlign: 'start' }}>اردو</th>
              <th style={{ textAlign: 'start' }}>हिन्दी</th>
            </tr>
          </thead>
          <tbody>
            {names.en.map((_, i) => (
              <tr key={i} style={{ borderBlockStart: '1px solid var(--tq-color-line)' }}>
                <td>{i + 1}</td>
                {locales.map((l) => (
                  <td key={l} lang={l} dir={l === 'ur' ? 'rtl' : 'ltr'} style={{ textAlign: 'start', paddingBlock: 4 }}>
                    {names[l][i]}
                  </td>
                ))}
              </tr>
            ))}
          </tbody>
        </table>
      ))}
    </div>
  );
}

const meta: Meta<typeof NamesPage> = { title: 'Foundations/Names', component: NamesPage };
export default meta;

export const Default: StoryObj<typeof NamesPage> = {};
