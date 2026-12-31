'use client';

import { Button } from '@/components/atoms/Button/Button';
import { WAY_IN } from '@/content/home';
import { APPLY } from '@/content/mentors';
import { cta } from '@/lib/analytics/ctaClicks';
import { partnerForm, signup, type PageKey, type SignupRole } from '@/lib/links';
import { useRememberedRole } from '@/lib/rememberedRole';

/** One action, named for the page. Home doesn't know who is asking, so it uses the last pill chosen. */
export function JoinButton({ active }: { active: PageKey }) {
  const remembered = useRememberedRole();
  const { label, role } = {
    home: { label: 'Join EduFurther', role: remembered },
    mentee: { label: 'Join as a mentee', role: 'mentee' },
    mentor: { label: APPLY, role: 'mentor' },
    partner: { label: WAY_IN.partner, role: null },
  }[active] as { label: string; role: SignupRole | null };
  return (
    <Button
      size="sm"
      href={role ? signup(role) : partnerForm()}
      {...cta('nav_join', role ? `signup_${role}` : 'page')}
    >
      {label}
    </Button>
  );
}
