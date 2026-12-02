import { createRef, type ComponentType } from 'react';
import { render } from '@testing-library/react';

/** The checks every Taqweem component must pass: it renders, its root carries
 *  its `tq-` class, a `className` is merged, extra props reach the root, and
 *  a ref points at the root. */
export function itFollowsTheConvention(
  name: string,
  // eslint-disable-next-line @typescript-eslint/no-explicit-any
  Component: ComponentType<any>,
  props: Record<string, unknown>,
  rootClass: string,
  /** Finds the root when it is not the first rendered element. */
  findRoot: (container: HTMLElement) => Element | null = (c) => c.firstElementChild,
) {
  it(`${name} follows the component convention`, () => {
    const ref = createRef<HTMLElement>();
    const { container } = render(
      <Component {...props} ref={ref} className="extra" data-probe="yes" />,
    );
    const root = findRoot(container);
    expect(root).not.toBeNull();
    expect(root).toHaveClass(rootClass, 'extra');
    expect(root).toHaveAttribute('data-probe', 'yes');
    expect(ref.current).toBe(root);
  });
}
