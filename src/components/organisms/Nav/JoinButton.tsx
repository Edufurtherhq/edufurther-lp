'use client';

import { Button } from '@/components/atoms/Button/Button';
import { track } from '@/lib/analytics/events';
import { partnerForm, signup, type PageKey, type SignupRole } from '@/lib/links';
import { useRememberedRole } from '@/lib/rememberedRole';

/** One action, named for the page. Home doesn't know who is asking, so it uses the last pill chosen. */
export function JoinButton({ active }: { active: PageKey }) {
  const remembered = useRememberedRole();
  const { label, role } = {
    home: { label: 'Join EduFurther', role: remembered },
    mentee: { label: 'Join as a mentee', role: 'mentee' },
    mentor: { label: 'Apply to mentor', role: 'mentor' },
    partner: { label: 'Partner with us', role: null },
  }[active] as { label: string; role: SignupRole | null };
  return (
    <Button
      size="sm"
      href={role ? signup(role) : partnerForm()}
      onClick={() =>
        track('cta_clicked', {
          page: active,
          cta: 'nav_join',
          target: role ? `signup_${role}` : 'page',
        })
      }
    >
      {label}
    </Button>
  );
}
