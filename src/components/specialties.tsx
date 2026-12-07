import {
  Activity,
  Baby,
  Droplets,
  Dna,
  Dumbbell,
  FlaskConical,
  HandHeart,
  HeartPulse,
  Ribbon,
  ScanFace,
  Smile,
  Sparkles,
  Stethoscope,
  Venus,
  type LucideIcon,
} from 'lucide-react';
import type { Database } from '@/integrations/supabase/types';
import { normalize, slugify } from '@/lib/blog';

export type Specialty = Database['public']['Tables']['site_content']['Row'];

const ICONS: [string, LucideIcon][] = [
  ['clinica', Stethoscope],
  ['cardio', HeartPulse],
  ['dentis', Smile],
  ['odonto', Smile],
  ['mastolog', Ribbon],
  ['estetic', Sparkles],
  ['obstetr', HandHeart],
  ['pediatr', Baby],
  ['exame', FlaskConical],
  ['fisio', Dumbbell],
  ['ginecolog', Venus],
  ['dermato', ScanFace],
  ['endocrin', Dna],
  ['urolog', Droplets],
];

export function iconFor(title: string): LucideIcon {
  const key = normalize(title);
  return ICONS.find(([k]) => key.includes(k))?.[1] ?? Activity;
}

export function SpecialtyIcon({ title, size = 26 }: { title: string; size?: number }) {
  const Icon = iconFor(title);
  return (
 <span className="inline-flex items-center justify-center" aria-hidden="true">
  <Icon size={size} strokeWidth={1.6} />
</span>
  );
}

export const specialtyAnchor = (title: string) => slugify(title);

/** A line repeated on most items (e.g. "Consulte disponibilidade pelo WhatsApp") is shown once, not on every card. */
export function commonDetail(items: Specialty[]): string | null {
  const counts = new Map<string, number>();
  for (const item of items) if (item.detail) counts.set(item.detail, (counts.get(item.detail) ?? 0) + 1);
  const top = [...counts.entries()].sort((a, b) => b[1] - a[1])[0];
  return top && top[1] >= 3 ? top[0] : null;
}
