import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
import { isOutside } from '@/lib/links';

type SmartLinkProps = ComponentPropsWithoutRef<'a'> & {
  href: string;
  /** Also for a page of ours, where leaving this one would lose something. */
  newTab?: boolean;
};

/**
 * A link that knows where it goes. This site's own pages go through the router, but not a
 * place on one: the browser moves focus there, and the router does not. An address outside
 * EduFurther opens a new tab, and says so to a screen reader. The rest, such as the app or an
 * email address, is a plain link.
 */
export function SmartLink({ href, newTab = isOutside(href), children, ...rest }: SmartLinkProps) {
  if (!newTab && href.startsWith('/') && !href.includes('#'))
    return (
      <Link {...rest} href={href}>
        {children}
      </Link>
    );
  return (
    <a {...rest} href={href} {...(newTab ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
      {/* The space sits outside the span: at its start it is dropped from the name. */}
      {newTab && ' '}
      {newTab && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
