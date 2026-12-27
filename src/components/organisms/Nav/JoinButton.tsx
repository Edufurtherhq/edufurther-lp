'use client';

import { Button } from '@/components/atoms/Button/Button';
import { partnerForm, signup, type PageKey } from '@/lib/links';
import { useRememberedRole } from '@/lib/rememberedRole';

/** One action, named for the page. Home doesn't know who is asking, so it uses the last pill chosen. */
export function JoinButton({ active }: { active: PageKey }) {
  const remembered = useRememberedRole();
  const { label, href } = {
    home: { label: 'Join EduFurther', href: signup(remembered) },
    mentee: { label: 'Join as a mentee', href: signup('mentee') },
    mentor: { label: 'Apply to mentor', href: signup('mentor') },
    partner: { label: 'Partner with us', href: partnerForm() },
  }[active];
  return (
    <Button size="sm" href={href}>
      {label}
    </Button>
  );
}
