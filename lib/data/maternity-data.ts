// 임산부 프로그램 (Maternity Program) 상담 데이터

export type MaternityStage = {
  id: string;
  label: string;
  description: string;
  icon: string;
};

export type SafetyItem = {
  id: string;
  text: string;
  severity: "block";
};

export type StageQuestion = {
  id: string;
  stageId: string;
  question: string;
  options: string[];
};

export type CareRoute = {
  stageId: string;
  steps: { phase: string; description: string; duration: string }[];
};

// ---------------------------------------------------------------------------
// 단계
// ---------------------------------------------------------------------------

export const maternityStages: MaternityStage[] = [
  {
    id: "prep",
    label: "임신 준비",
    description: "임신을 계획하고 있는 단계",
    icon: "🌱",
  },
  {
    id: "prenatal",
    label: "산전 관리",
    description: "임신 중 케어가 필요한 단계",
    icon: "🤰",
  },
  {
    id: "postnatal",
    label: "산후 관리",
    description: "출산 후 회복이 필요한 단계",
    icon: "👶",
  },
];

// ---------------------------------------------------------------------------
// 안전 필터 (하나라도 체크 시 관리 차단)
// ---------------------------------------------------------------------------

export const safetyItems: SafetyItem[] = [
  {
    id: "safety-1",
    text: "현재 출혈이 있거나 최근 출혈이 있었습니다",
    severity: "block",
  },
  {
    id: "safety-2",
    text: "의사로부터 절대 안정을 지시받았습니다",
    severity: "block",
  },
  {
    id: "safety-3",
    text: "임신성 고혈압 또는 전자간증 진단을 받았습니다",
    severity: "block",
  },
  {
    id: "safety-4",
    text: "조기 진통이 있거나 조산 위험이 있습니다",
    severity: "block",
  },
  {
    id: "safety-5",
    text: "태반 이상(전치태반 등)을 진단받았습니다",
    severity: "block",
  },
  {
    id: "safety-6",
    text: "최근 수술을 받았습니다 (제왕절개 포함, 6주 이내)",
    severity: "block",
  },
  {
    id: "safety-7",
    text: "현재 심한 통증이나 이상 증상이 있습니다",
    severity: "block",
  },
];

// ---------------------------------------------------------------------------
// 단계별 질문
// ---------------------------------------------------------------------------

export const stageQuestions: StageQuestion[] = [
  // ── 임신 준비 (prep) ─────────────────────────────────────────
  {
    id: "prep-1",
    stageId: "prep",
    question: "현재 생리 주기는 어떤가요?",
    options: ["규칙적 (28-35일)", "불규칙적", "잘 모르겠어요"],
  },
  {
    id: "prep-2",
    stageId: "prep",
    question: "스트레스 수준은 어떤가요?",
    options: ["낮은 편", "보통", "높은 편"],
  },
  {
    id: "prep-3",
    stageId: "prep",
    question: "현재 운동을 하고 계신가요?",
    options: ["규칙적으로 운동", "가끔 운동", "거의 안 함"],
  },
  {
    id: "prep-4",
    stageId: "prep",
    question: "현재 가장 원하는 관리는?",
    options: ["체형 관리", "컨디션 개선", "스트레스 해소", "피부 관리"],
  },

  // ── 산전 관리 (prenatal) ──────────────────────────────────────
  {
    id: "prenatal-1",
    stageId: "prenatal",
    question: "현재 임신 주수는?",
    options: ["12주 이하", "13-28주", "29주 이상"],
  },
  {
    id: "prenatal-2",
    stageId: "prenatal",
    question: "현재 가장 불편한 부분은?",
    options: ["허리 통증", "다리 부종", "피로감", "수면 문제"],
  },
  {
    id: "prenatal-3",
    stageId: "prenatal",
    question: "이전 관리 경험이 있으신가요?",
    options: ["정기적으로 받았음", "가끔 받았음", "처음"],
  },
  {
    id: "prenatal-4",
    stageId: "prenatal",
    question: "관리 시 가장 원하는 것은?",
    options: ["통증 완화", "부종 관리", "릴랙싱", "피부 관리"],
  },

  // ── 산후 관리 (postnatal) ─────────────────────────────────────
  {
    id: "postnatal-1",
    stageId: "postnatal",
    question: "출산 방법은?",
    options: ["자연분만", "제왕절개"],
  },
  {
    id: "postnatal-2",
    stageId: "postnatal",
    question: "출산 후 기간은?",
    options: ["6주~3개월", "3~6개월", "6개월 이상"],
  },
  {
    id: "postnatal-3",
    stageId: "postnatal",
    question: "모유 수유 중이신가요?",
    options: ["예", "아니오"],
  },
  {
    id: "postnatal-4",
    stageId: "postnatal",
    question: "현재 가장 불편한 부분은?",
    options: ["체형 변화", "복부 관리", "골반/허리 통증", "전체 컨디션"],
  },
  {
    id: "postnatal-5",
    stageId: "postnatal",
    question: "관리 목표는?",
    options: ["체형 회복", "통증 관리", "컨디션 회복", "스트레스 관리"],
  },
];

// ---------------------------------------------------------------------------
// 케어 루트 (단계별 3-phase 관리 경로)
// ---------------------------------------------------------------------------

export const careRoutes: CareRoute[] = [
  {
    stageId: "prep",
    steps: [
      {
        phase: "기초 컨디션 조성",
        description:
          "전신 순환을 개선하고 기초 체온을 높여 임신에 최적화된 신체 상태를 만듭니다. 아로마 테라피와 림프 순환 관리를 병행합니다.",
        duration: "4주",
      },
      {
        phase: "바디 밸런스",
        description:
          "골반 주변 순환을 집중 개선하고 호르몬 밸런스를 위한 릴랙싱 관리를 진행합니다. 스트레스 관리와 컨디션 최적화에 집중합니다.",
        duration: "4주",
      },
      {
        phase: "최적 컨디션 유지",
        description:
          "안정된 컨디션을 유지하며, 주기적인 관리로 최적의 신체 상태를 지속합니다. 필요에 따라 관리 강도를 조절합니다.",
        duration: "지속",
      },
    ],
  },
  {
    stageId: "prenatal",
    steps: [
      {
        phase: "안정기 순환 관리",
        description:
          "임산부에게 안전한 압력과 자세로 전신 순환을 부드럽게 개선합니다. 부종 예방과 기초 컨디션 유지에 집중합니다.",
        duration: "4주",
      },
      {
        phase: "부종/통증 집중 관리",
        description:
          "임신 중기 이후 증가하는 부종과 허리·골반 통증을 집중 관리합니다. 림프 드레니지와 부드러운 근막 이완을 진행합니다.",
        duration: "4주",
      },
      {
        phase: "출산 준비 릴랙싱",
        description:
          "출산을 앞두고 심신의 긴장을 풀어주는 릴랙싱 관리에 집중합니다. 호흡법 안내와 함께 편안한 컨디션을 유지합니다.",
        duration: "4주",
      },
    ],
  },
  {
    stageId: "postnatal",
    steps: [
      {
        phase: "산후 회복 관리",
        description:
          "출산 후 약해진 체력과 컨디션을 회복하는 데 집중합니다. 부드러운 순환 관리와 전신 릴랙싱으로 회복을 촉진합니다.",
        duration: "4주",
      },
      {
        phase: "체형 회복 집중",
        description:
          "벌어진 골반과 약해진 복근을 중심으로 체형 회복 관리를 집중적으로 진행합니다. 부위별 슬리밍과 탄력 관리를 병행합니다.",
        duration: "8주",
      },
      {
        phase: "라인 완성 유지",
        description:
          "회복된 체형을 유지하고 라인을 정돈하는 마무리 관리를 진행합니다. 일상 컨디션 관리와 주기적인 유지 케어를 병행합니다.",
        duration: "지속",
      },
    ],
  },
];
