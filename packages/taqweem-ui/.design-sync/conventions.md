# Building with Taqweem

Taqweem is a design system for a Hijri calendar app: two themes, three languages (English, Urdu, Hindi), Arabic-geometric ornament. Phone first; start layouts at 360px wide.

## Always wrap in `TaqweemProvider`

Every screen sits inside one `TaqweemProvider`. It renders the `.tq-root` element that carries the colours, fonts, language and direction. Outside it, components lose their theme and fonts.

```jsx
const { TaqweemProvider, AppBar, MonthHeader, MonthGrid, PatternSurface } = window.Taqweem;

<TaqweemProvider locale="en" theme="light" numerals="latin">
  <AppBar title="Taqweem" />
  <MonthHeader month={3} year={1448} />
  <PatternSurface>
    <div style={{ padding: 'var(--tq-space-4)' }}>
      <MonthGrid days={days} firstWeekday={2} today={9} aria-label="Rabiʻ al-Awwal 1448" />
    </div>
  </PatternSurface>
</TaqweemProvider>
```

| Prop | Values | Default |
|---|---|---|
| `locale` | `en`, `ur` (right-to-left, Nastaliq), `hi` (Devanagari) | `en` |
| `theme` | `light`, `dark`, `system` | `system` |
| `numerals` | `latin`, `native` (۱۲۳ in Urdu, १२३ in Hindi) | `latin` |

`useTaqweem()` returns `locale`, `dir`, `theme`, `numerals`, `ornament` and `formatNumber(n)`. Print every number through `formatNumber`.

## Things that go wrong silently

- **The app supplies the data.** Components do no date arithmetic. `MonthGrid` takes `days` (`{ hijriDay, gregorianDay?, events? }[]`), `firstWeekday` (0 = Sunday), and `today`.
- **No built-in words.** Every label, including screen-reader labels (`label`, `aria-label`, `previousLabel`, `nextLabel`), is a prop. Pass text in the active language. Month and weekday names ship as `HIJRI_MONTHS[locale]`, `GREGORIAN_MONTHS[locale]`, `WEEKDAYS[locale]`, `WEEKDAYS_SHORT[locale]`.
- **One line in another language** takes `lang` on `Text` or `Heading`; that picks the script's font and direction.
- **`PatternBand` leaves its teeth transparent** so the page shows through. `AppBar` and `MonthHeader` handle this themselves (`band` prop). Do not put a `PatternBand` in your own solid-colour box.
- **`PatternSurface`** puts a faint dotted or `girih` pattern behind its children; use it for the page body under the header, not behind dense text blocks.

## Styling your own layout

There are no utility classes. Component classes start with `tq-` and are not for reuse. Style your own layout glue with inline styles or your own CSS, using the tokens:

| Family | Tokens |
|---|---|
| Colour | `--tq-color-ground`, `--tq-color-surface`, `--tq-color-text`, `--tq-color-text-muted`, `--tq-color-line`, `--tq-color-header`, `--tq-color-on-header`, `--tq-color-gold`, `--tq-color-accent`, `--tq-color-on-accent`, `--tq-color-today`, `--tq-color-on-today`, `--tq-color-friday`, `--tq-color-focus` |
| Event tones | `--tq-tone-gold`, `--tq-tone-teal`, `--tq-tone-terracotta`, `--tq-tone-indigo`, `--tq-tone-rose` (also the `tone` prop) |
| Space | `--tq-space-1` (4px) to `--tq-space-8` (40px) |
| Type | `--tq-font-heading`, `--tq-font-body`, `--tq-font-size-xs` (12px) to `--tq-font-size-2xl` (28px) |
| Shape | `--tq-radius-sm`, `--tq-radius-md`, `--tq-radius-lg`, `--tq-radius-control`, `--tq-radius-pill`, `--tq-shadow-1`, `--tq-shadow-2` |
| Touch | `--tq-target` (44px minimum tap size) |

Never hard-code a colour: the two themes differ in every colour token. Use logical properties (`margin-inline-start`, `padding-block`, `inset-inline-end`), never `left` or `right`, so the layout mirrors in Urdu. Use `Text` and `Heading` for words, not bare elements.

## Where the truth is

- `tokens.css` and `tokens.json`: every token, per theme.
- `components/bundle.css`: the component styles.
- `components/index.d.ts`: every component's props.
- `components/<Name>/README.md`: usage for that component.
