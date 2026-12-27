'use client';

import { useEffect } from 'react';
import { carryCampaign } from '@/lib/campaign';

export function CampaignLinks() {
  useEffect(carryCampaign, []);
  return null;
}
