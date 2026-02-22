const CATEGORY_TYPE_MAP: Record<string, string> = {
  '바디라인/체형': '바디라인유지형',
  '슬리밍': '셀룰라이트형',
  '부종·순환': '붓기형',
  '통증·뻐근함': '통증형',
};

export type BodyTypeResult = {
  primaryType: string;
  scores: Record<string, number>;
  allTypes: { type: string; score: number }[];
};

export function classifyBodyType(
  answers: Record<string, boolean[]>
): BodyTypeResult {
  const scores: Record<string, number> = {};
  let totalChecked = 0;

  for (const [category, checks] of Object.entries(answers)) {
    const count = checks.filter(Boolean).length;
    scores[category] = count;
    totalChecked += count;
  }

  // If total checked items are low across all categories, classify as 면역형
  if (totalChecked <= 2) {
    const allTypes = Object.entries(scores)
      .map(([category, score]) => ({
        type: CATEGORY_TYPE_MAP[category] ?? category,
        score,
      }))
      .sort((a, b) => b.score - a.score);

    return {
      primaryType: '면역형',
      scores,
      allTypes,
    };
  }

  // Find the dominant category
  const sorted = Object.entries(scores).sort(([, a], [, b]) => b - a);
  const [topCategory] = sorted[0];
  const primaryType = CATEGORY_TYPE_MAP[topCategory] ?? topCategory;

  const allTypes = sorted.map(([category, score]) => ({
    type: CATEGORY_TYPE_MAP[category] ?? category,
    score,
  }));

  return {
    primaryType,
    scores,
    allTypes,
  };
}
