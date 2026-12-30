import Link from 'next/link';
import type { ComponentPropsWithoutRef } from 'react';
import { isOutside } from '@/lib/links';

type SmartLinkProps = ComponentPropsWithoutRef<'a'> & { href: string };

/**
 * A link that knows where it goes. This site's own pages go through the router, but not a
 * place on one: the browser moves focus there, and the router does not. An address outside
 * EduFurther opens a new tab, and says so to a screen reader. The rest, such as the app or an
 * email address, is a plain link.
 */
export function SmartLink({ href, children, ...rest }: SmartLinkProps) {
  if (href.startsWith('/') && !href.includes('#'))
    return (
      <Link {...rest} href={href}>
        {children}
      </Link>
    );
  const outside = isOutside(href);
  return (
    <a {...rest} href={href} {...(outside ? { target: '_blank', rel: 'noopener' } : {})}>
      {children}
      {/* The space sits outside the span: at its start it is dropped from the name. */}
      {outside && ' '}
      {outside && <span className="sr-only">(opens in a new tab)</span>}
    </a>
  );
}
