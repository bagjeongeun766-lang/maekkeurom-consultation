// 윤곽 밸런스 (Facial Contour Balance) 상담 데이터

export type ContourConcern = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export type ContourProgram = {
  id: string;
  name: string;
  description: string;
  relatedConcerns: string[];
  sessions: string;
  frequency: string;
};

export type EffectTableEntry = {
  session: string;
  effect: string;
};

export type QnaItem = {
  question: string;
  answer: string;
};

// ---------------------------------------------------------------------------
// 고민 항목
// ---------------------------------------------------------------------------

export const contourConcerns: ContourConcern[] = [
  {
    id: "asymmetry",
    label: "비대칭",
    description: "좌우 얼굴 균형이 달라 보여요",
    icon: "↔️",
  },
  {
    id: "volume",
    label: "땅콩형 얼굴 / 볼륨 부족",
    description: "얼굴 볼륨이 부족하거나 꺼져 보여요",
    icon: "🥜",
  },
  {
    id: "midface",
    label: "중안부 길이",
    description: "중안부(코~입)가 길어 보여요",
    icon: "📏",
  },
  {
    id: "tightening",
    label: "얼굴 축소 / 탄력",
    description: "얼굴이 커 보이거나 탄력이 부족해요",
    icon: "✨",
  },
  {
    id: "cheekbone",
    label: "광대 / 관자놀이",
    description: "광대가 돌출되거나 관자놀이가 꺼져 보여요",
    icon: "💎",
  },
  {
    id: "jawline",
    label: "사각턱 / 이중턱",
    description: "턱 라인이 각지거나 이중턱이 있어요",
    icon: "🔲",
  },
];

// ---------------------------------------------------------------------------
// 프로그램 추천
// ---------------------------------------------------------------------------

export const contourPrograms: ContourProgram[] = [
  {
    id: "face-lifting",
    name: "페이스 리프팅",
    description:
      "얼굴 전체의 리프팅과 탄력을 회복하여 자연스러운 볼륨감과 대칭을 되찾아주는 프로그램입니다.",
    relatedConcerns: ["asymmetry", "tightening", "midface"],
    sessions: "10회",
    frequency: "주 1회",
  },
  {
    id: "volume-balance",
    name: "볼륨 밸런스",
    description:
      "꺼진 부위에 자연스러운 볼륨을 채워주고 좌우 균형을 맞춰주는 집중 프로그램입니다.",
    relatedConcerns: ["volume", "asymmetry"],
    sessions: "8회",
    frequency: "주 1회",
  },
  {
    id: "jawline-care",
    name: "턱라인 케어",
    description:
      "사각턱, 이중턱, 광대 라인을 정돈하여 갸름하고 매끄러운 턱라인을 만들어주는 프로그램입니다.",
    relatedConcerns: ["jawline", "cheekbone"],
    sessions: "10회",
    frequency: "주 1-2회",
  },
  {
    id: "contour-total",
    name: "윤곽 밸런스 토탈",
    description:
      "얼굴 윤곽 전체를 종합적으로 관리하여 균형 잡힌 얼굴형을 완성하는 토탈 프로그램입니다.",
    relatedConcerns: [
      "asymmetry",
      "volume",
      "midface",
      "tightening",
      "cheekbone",
      "jawline",
    ],
    sessions: "12회",
    frequency: "주 1-2회",
  },
];

// ---------------------------------------------------------------------------
// 회차별 기대 효과 테이블
// ---------------------------------------------------------------------------

export const effectTable: EffectTableEntry[] = [
  { session: "1-3회", effect: "순환 개선, 부기 감소" },
  { session: "4-6회", effect: "라인 변화 시작, 볼륨 개선" },
  { session: "7-10회", effect: "윤곽 변화 체감, 비대칭 개선" },
  { session: "10회+", effect: "유지 관리 단계" },
];

// ---------------------------------------------------------------------------
// 자주 묻는 질문
// ---------------------------------------------------------------------------

export const contourQna: QnaItem[] = [
  {
    question: "관리는 얼마나 자주 받아야 하나요?",
    answer:
      "초기 집중기(1-2개월)는 주 2회, 이후 유지기는 주 1회를 권장합니다.",
  },
  {
    question: "효과는 언제부터 느낄 수 있나요?",
    answer:
      "보통 3-4회차부터 라인 변화를 느끼기 시작하며, 7회차 이후 뚜렷한 변화를 체감합니다.",
  },
  {
    question: "관리 후 주의사항이 있나요?",
    answer:
      "관리 당일은 과도한 음주와 자극적인 음식을 피하고, 충분한 수분 섭취를 권장합니다.",
  },
  {
    question: "다른 시술과 병행 가능한가요?",
    answer:
      "네, 대부분의 시술과 병행 가능합니다. 다만 침습적 시술 직후에는 1-2주 간격을 두시는 것이 좋습니다.",
  },
];
