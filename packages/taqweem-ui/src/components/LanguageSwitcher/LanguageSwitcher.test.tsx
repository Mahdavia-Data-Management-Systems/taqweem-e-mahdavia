import { render, screen } from '@testing-library/react';
import userEvent from '@testing-library/user-event';
import { itFollowsTheConvention } from '../../test/convention';
import { LanguageSwitcher } from './LanguageSwitcher';

const noop = () => {};

describe('LanguageSwitcher', () => {
  itFollowsTheConvention(
    'LanguageSwitcher', LanguageSwitcher, { value: 'en', onChange: noop, 'aria-label': 'Language' }, 'tq-language-switcher',
  );

  it('offers the three languages, each named in its own language', () => {
    render(<LanguageSwitcher value="en" onChange={noop} aria-label="Language" />);
    expect(screen.getByRole('radiogroup', { name: 'Language' })).toBeInTheDocument();
    expect(screen.getAllByRole('radio').map((r) => r.textContent)).toEqual(['English', 'اردو', 'हिन्दी']);
  });

  it('sets each name in its own script', () => {
    render(<LanguageSwitcher value="en" onChange={noop} aria-label="Language" />);
    expect(screen.getByText('English').closest('[lang]')).toHaveAttribute('lang', 'en');
    expect(screen.getByText('اردو').closest('[lang]')).toHaveAttribute('lang', 'ur');
    expect(screen.getByText('हिन्दी').closest('[lang]')).toHaveAttribute('lang', 'hi');
  });

  it('checks the active language', () => {
    render(<LanguageSwitcher value="hi" onChange={noop} aria-label="Language" />);
    expect(screen.getByRole('radio', { name: 'हिन्दी' })).toHaveAttribute('aria-checked', 'true');
  });

  it('calls onChange with the locale when a language is chosen', async () => {
    const onChange = vi.fn();
    render(<LanguageSwitcher value="en" onChange={onChange} aria-label="Language" />);
    await userEvent.click(screen.getByRole('radio', { name: 'اردو' }));
    expect(onChange).toHaveBeenCalledWith('ur');
  });

  it('lets labels override the names', () => {
    render(<LanguageSwitcher value="en" onChange={noop} aria-label="Language" labels={{ en: 'En', ur: 'اردو', hi: 'हिं' }} />);
    expect(screen.getAllByRole('radio').map((r) => r.textContent)).toEqual(['En', 'اردو', 'हिं']);
  });
});
