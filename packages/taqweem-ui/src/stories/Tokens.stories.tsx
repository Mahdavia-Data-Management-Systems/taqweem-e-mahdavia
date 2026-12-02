import type { Meta, StoryObj } from '@storybook/react-vite';

const colours = [
  'ground', 'text', 'text-muted', 'header', 'on-header', 'gold-on-header', 'surface', 'line',
  'gold', 'accent', 'on-accent', 'today', 'on-today', 'friday', 'focus',
];
const tones = ['gold', 'teal', 'terracotta', 'indigo', 'rose'];

function Swatch({ name, variable }: { name: string; variable: string }) {
  return (
    <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
      <span
        style={{
          inlineSize: 40, blockSize: 40, flex: 'none',
          background: `var(${variable})`,
          border: '1px solid var(--tq-color-line)',
          borderRadius: 'var(--tq-radius-sm)',
        }}
      />
      <code style={{ fontSize: 12 }}>{name}</code>
    </div>
  );
}

function TokensPage() {
  return (
    <div style={{ display: 'grid', gap: 24, maxInlineSize: 720 }}>
      <section>
        <h2 style={{ fontFamily: 'var(--tq-font-heading)', fontWeight: 400 }}>Colour</h2>
        <div style={{ display: 'grid', gridTemplateColumns: 'repeat(auto-fill, minmax(200px, 1fr))', gap: 12 }}>
          {colours.map((c) => <Swatch key={c} name={`--tq-color-${c}`} variable={`--tq-color-${c}`} />)}
          {tones.map((t) => <Swatch key={t} name={`--tq-tone-${t}`} variable={`--tq-tone-${t}`} />)}
        </div>
      </section>
      <section>
        <h2 style={{ fontFamily: 'var(--tq-font-heading)', fontWeight: 400 }}>Type</h2>
        <p lang="en" dir="ltr" style={{ fontFamily: 'var(--tq-font-heading)', fontSize: 28, margin: 0 }}>Rabiʻ al-Awwal 1448</p>
        <p lang="en" dir="ltr" style={{ margin: 0 }}>The month begins when the new crescent is sighted.</p>
        <p lang="ur" dir="rtl" style={{ fontSize: 28, margin: 0 }}>ربیع الاوّل ۱۴۴۸</p>
        <p lang="ur" dir="rtl" style={{ fontSize: 18, margin: 0 }}>مہینہ نئے چاند کے نظر آنے سے شروع ہوتا ہے۔</p>
        <p lang="hi" dir="ltr" style={{ fontSize: 28, margin: 0 }}>रबी-उल-अव्वल १४४८</p>
        <p lang="hi" dir="ltr" style={{ margin: 0 }}>महीना नए चाँद के दिखने से शुरू होता है।</p>
      </section>
    </div>
  );
}

const meta: Meta<typeof TokensPage> = { title: 'Foundations/Tokens', component: TokensPage };
export default meta;

export const Default: StoryObj<typeof TokensPage> = {};
