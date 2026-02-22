// 웨딩 프로그램 (Wedding Program) 상담 데이터

export type WeddingConcern = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export type TimelineTier = {
  id: "A" | "B" | "C";
  label: string;
  monthRange: string;
  description: string;
  approach: string;
};

export type RecommendationCard = {
  concernId: string;
  tierId: string;
  title: string;
  description: string;
  keyPoints: string[];
  sessions: string;
  frequency: string;
};

// ---------------------------------------------------------------------------
// 웨딩 고민 항목
// ---------------------------------------------------------------------------

export const weddingConcerns: WeddingConcern[] = [
  {
    id: "pregnancy-prep",
    label: "임신 준비",
    description: "웨딩 후 임신을 계획하고 있어요",
    icon: "🤰",
  },
  {
    id: "full-slimming",
    label: "전체 슬리밍",
    description: "전체적인 체형 관리가 필요해요",
    icon: "✨",
  },
  {
    id: "dress-fit",
    label: "드레스 핏",
    description: "드레스 라인에 맞는 관리가 필요해요",
    icon: "👗",
  },
  {
    id: "arms",
    label: "팔뚝 관리",
    description: "팔뚝 라인이 신경 쓰여요",
    icon: "💪",
  },
  {
    id: "contour",
    label: "웨딩 윤곽",
    description: "얼굴 윤곽 관리가 필요해요",
    icon: "💎",
  },
];

// ---------------------------------------------------------------------------
// 타임라인 티어
// ---------------------------------------------------------------------------

export const timelineTiers: TimelineTier[] = [
  {
    id: "A",
    label: "장기 설계형",
    monthRange: "7~12개월",
    description: "충분한 시간으로 체계적인 관리가 가능합니다",
    approach: "기초 컨디션 → 집중 관리 → 마무리 케어",
  },
  {
    id: "B",
    label: "중기 집중형",
    monthRange: "4~6개월",
    description: "집중 관리로 효과적인 변화를 만들 수 있습니다",
    approach: "집중 관리 → 마무리 케어",
  },
  {
    id: "C",
    label: "퀵 루트",
    monthRange: "1~3개월",
    description: "핵심 부위 집중 관리로 최대 효과를 냅니다",
    approach: "핵심 집중 → 즉각 효과",
  },
];

// ---------------------------------------------------------------------------
// 추천 카드 (5 concerns × 3 tiers = 15 cards)
// ---------------------------------------------------------------------------

export const recommendationCards: RecommendationCard[] = [
  // ── 임신 준비 ──────────────────────────────────────────────
  {
    concernId: "pregnancy-prep",
    tierId: "A",
    title: "[임신 준비] 장기 설계 플랜",
    description:
      "충분한 기간 동안 체질 개선과 컨디션 최적화에 집중하여 임신을 위한 최적의 몸 상태를 만듭니다.",
    keyPoints: [
      "기초 체온 및 순환 개선 관리",
      "스트레스 해소를 위한 아로마 릴랙싱",
      "골반 주변 순환 집중 케어",
    ],
    sessions: "24회",
    frequency: "주 2회",
  },
  {
    concernId: "pregnancy-prep",
    tierId: "B",
    title: "[임신 준비] 중기 집중 플랜",
    description:
      "순환 개선과 컨디션 회복에 집중하여 임신 준비를 위한 기반을 다집니다.",
    keyPoints: [
      "전신 순환 활성화 관리",
      "하복부·골반 집중 순환 케어",
      "면역력 강화 아로마 관리",
    ],
    sessions: "16회",
    frequency: "주 2회",
  },
  {
    concernId: "pregnancy-prep",
    tierId: "C",
    title: "[임신 준비] 퀵 컨디셔닝 플랜",
    description:
      "단기간 집중 컨디셔닝으로 기초 컨디션을 빠르게 끌어올립니다.",
    keyPoints: [
      "전신 순환 촉진 집중 관리",
      "스트레스 완화 릴랙싱",
      "기초 컨디션 부스팅",
    ],
    sessions: "8회",
    frequency: "주 2-3회",
  },

  // ── 전체 슬리밍 ─────────────────────────────────────────────
  {
    concernId: "full-slimming",
    tierId: "A",
    title: "[전체 슬리밍] 장기 설계 플랜",
    description:
      "체계적인 단계별 접근으로 전체 체형을 관리하며, 요요 없이 라인을 완성합니다.",
    keyPoints: [
      "기초 대사 활성화 및 순환 개선",
      "부위별 집중 슬리밍 관리",
      "관리 효과 유지를 위한 마무리 케어",
    ],
    sessions: "30회",
    frequency: "주 2회",
  },
  {
    concernId: "full-slimming",
    tierId: "B",
    title: "[전체 슬리밍] 중기 집중 플랜",
    description:
      "핵심 부위 위주로 집중 슬리밍하여 드레스 피팅 전 최대 효과를 만듭니다.",
    keyPoints: [
      "고주파·흡입 병행 슬리밍",
      "셀룰라이트 집중 관리",
      "바디라인 정돈 마무리 케어",
    ],
    sessions: "20회",
    frequency: "주 2-3회",
  },
  {
    concernId: "full-slimming",
    tierId: "C",
    title: "[전체 슬리밍] 퀵 슬리밍 플랜",
    description:
      "단기간 초집중 관리로 체형의 즉각적인 변화를 이끌어냅니다.",
    keyPoints: [
      "초집중 슬리밍 부스팅",
      "부종 제거 + 라인 관리 동시 진행",
      "웨딩 직전 집중 마무리",
    ],
    sessions: "10회",
    frequency: "주 3회",
  },

  // ── 드레스 핏 ──────────────────────────────────────────────
  {
    concernId: "dress-fit",
    tierId: "A",
    title: "[드레스 핏] 장기 설계 플랜",
    description:
      "드레스 라인에 맞춰 등, 팔, 허리 라인을 체계적으로 정돈합니다.",
    keyPoints: [
      "등라인·겨드랑이 부위 관리",
      "허리·옆구리 슬리밍",
      "전체 바디라인 톤업 및 탄력 관리",
    ],
    sessions: "24회",
    frequency: "주 2회",
  },
  {
    concernId: "dress-fit",
    tierId: "B",
    title: "[드레스 핏] 중기 집중 플랜",
    description:
      "드레스 노출 부위를 집중 관리하여 매끄러운 라인을 완성합니다.",
    keyPoints: [
      "등·겨드랑이 집중 슬리밍",
      "브라라인·허리 관리",
      "피부 탄력 및 결 개선",
    ],
    sessions: "16회",
    frequency: "주 2회",
  },
  {
    concernId: "dress-fit",
    tierId: "C",
    title: "[드레스 핏] 퀵 핏 플랜",
    description:
      "드레스 피팅에 맞춰 노출 부위의 즉각적인 라인 정돈에 집중합니다.",
    keyPoints: [
      "등라인 집중 관리",
      "부종 제거로 즉각적 사이즈 다운",
      "피부결 정돈 마무리 케어",
    ],
    sessions: "8회",
    frequency: "주 2-3회",
  },

  // ── 팔뚝 관리 ──────────────────────────────────────────────
  {
    concernId: "arms",
    tierId: "A",
    title: "[팔뚝 관리] 장기 설계 플랜",
    description:
      "팔뚝 지방 감소와 탄력 회복을 체계적으로 진행하여 슬림한 팔라인을 완성합니다.",
    keyPoints: [
      "팔뚝 순환 개선 및 셀룰라이트 연화",
      "고주파·흡입 병행 팔뚝 슬리밍",
      "피부 탄력 강화 및 라인 유지 관리",
    ],
    sessions: "20회",
    frequency: "주 1-2회",
  },
  {
    concernId: "arms",
    tierId: "B",
    title: "[팔뚝 관리] 중기 집중 플랜",
    description:
      "팔뚝 부위 집중 관리로 효과적인 라인 변화를 만들어냅니다.",
    keyPoints: [
      "팔뚝 집중 슬리밍 관리",
      "겨드랑이~팔뚝 림프 순환 케어",
      "탄력 강화 마무리 관리",
    ],
    sessions: "12회",
    frequency: "주 2회",
  },
  {
    concernId: "arms",
    tierId: "C",
    title: "[팔뚝 관리] 퀵 팔뚝 플랜",
    description:
      "단기 집중 관리로 팔뚝 라인의 즉각적인 개선에 집중합니다.",
    keyPoints: [
      "팔뚝 초집중 슬리밍",
      "부종 제거 즉효 관리",
      "웨딩 직전 팔뚝 라인 마무리",
    ],
    sessions: "6회",
    frequency: "주 2-3회",
  },

  // ── 웨딩 윤곽 ──────────────────────────────────────────────
  {
    concernId: "contour",
    tierId: "A",
    title: "[웨딩 윤곽] 장기 설계 플랜",
    description:
      "얼굴 윤곽 전체를 체계적으로 관리하여 사진 촬영에 최적인 얼굴형을 완성합니다.",
    keyPoints: [
      "얼굴 비대칭 교정 및 리프팅",
      "볼륨 밸런스·턱라인 정돈",
      "웨딩 촬영 직전 마무리 윤곽 케어",
    ],
    sessions: "20회",
    frequency: "주 1-2회",
  },
  {
    concernId: "contour",
    tierId: "B",
    title: "[웨딩 윤곽] 중기 집중 플랜",
    description:
      "핵심 윤곽 포인트를 집중 관리하여 짧은 기간 내 변화를 만듭니다.",
    keyPoints: [
      "페이스 리프팅 집중 관리",
      "턱라인·광대 라인 케어",
      "촬영 전 부기 관리 마무리",
    ],
    sessions: "12회",
    frequency: "주 2회",
  },
  {
    concernId: "contour",
    tierId: "C",
    title: "[웨딩 윤곽] 퀵 윤곽 플랜",
    description:
      "웨딩 직전 얼굴 부기 제거와 라인 정돈에 초집중합니다.",
    keyPoints: [
      "부기 제거 즉효 관리",
      "턱라인 리프팅 집중 케어",
      "촬영 당일 컨디셔닝",
    ],
    sessions: "6회",
    frequency: "주 2-3회",
  },
];
