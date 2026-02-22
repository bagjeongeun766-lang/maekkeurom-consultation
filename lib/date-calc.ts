export type TimelineTier = 'A' | 'B' | 'C';

export type TimelineResult = {
  monthsRemaining: number;
  weeksRemaining: number;
  tier: TimelineTier;
  tierLabel: string;
};

const TIER_LABELS: Record<TimelineTier, string> = {
  A: '장기 설계형',
  B: '중기 집중형',
  C: '퀵 루트',
};

export function calculateTimeline(weddingDate: string): TimelineResult {
  const wedding = new Date(weddingDate);
  const today = new Date();
  today.setHours(0, 0, 0, 0);
  wedding.setHours(0, 0, 0, 0);

  const diffMs = wedding.getTime() - today.getTime();
  const diffDays = Math.max(0, Math.ceil(diffMs / (1000 * 60 * 60 * 24)));
  const weeksRemaining = Math.floor(diffDays / 7);
  const monthsRemaining = Math.round(diffDays / 30.44);

  let tier: TimelineTier;

  if (monthsRemaining >= 7) {
    tier = 'A';
  } else if (monthsRemaining >= 4) {
    tier = 'B';
  } else {
    tier = 'C';
  }

  return {
    monthsRemaining,
    weeksRemaining,
    tier,
    tierLabel: TIER_LABELS[tier],
  };
}
