export interface TeenKeywordCard {
  id: string;
  keyword: string;
  subtitle: string;
  coachQuestion: string;
  insight: string;
  weeklyExperiment: string;
}

export interface UnifiedProgramStage {
  step: string;
  referenceSessions: string;
  title: string;
  subtitle: string;
  description: string;
  focusPoints: string[];
}

export interface ProgramDeliverable {
  index: string;
  title: string;
  detailLines: string[];
}

export interface ParentCommunicationStep {
  title: string;
  descriptionLines: string[];
}

export interface RefundPolicyItem {
  text: string;
  highlight?: string;
}

export interface ProgramOptionItem {
  label: string;
  title: string;
  description: string;
}

export interface CredentialGroup {
  category: string;
  title: string;
  description: string;
}

export interface AcademicItem {
  institution: string;
  detail: string;
}

export interface FaqItem {
  id: string;
  category: string;
  question: string;
  answer: string;
  exceptionNote?: {
    title: string;
    body: string;
  };
}

export interface HeroFoundationItem {
  label: string;
  value: string;
  detailLines?: string[];
  bullets?: string[];
}

export const HERO_FOUNDATIONS: HeroFoundationItem[] = [
  {
    label: '철학 · Philosophy',
    value: '내면의 힘을 통한 자기 주도 성장',
    detailLines: [
      '누구에게나 스스로 설 수 있는 내면의 힘이 있습니다. 미완성이 아닌 가능성으로 바라보고, 있는 그대로를 존중하는 신뢰 안에서 그 힘은 펼쳐집니다.',
    ],
  },
  {
    label: '방식 · Method',
    value: '코칭과 실행 멘토링의 결합',
    detailLines: [
      '대화로 생각을 끌어내는 코칭에, 문제를 구조화하고 실행으로 옮기는 멘토링을 더합니다. 수석 Thinking Partner가 처음부터 끝까지 1인으로 전담해 막연한 고민을 스스로 계획하고 움직이는 힘으로 연결합니다.',
    ],
  },
  {
    label: '변화 · Home Signals',
    value: '가정에서 먼저 보이는 변화 (예시)',
    bullets: [
      '시험이 끝난 뒤 무너진 리듬을 스스로 점검하고, 다음 주 할 일의 우선순위를 직접 고르는 태도가 보이기 시작합니다.',
      '막연한 불안 대신 ‘지금 당장 확인할 질문’과 ‘미뤄둘 일’을 구분해 부모에게 먼저 공유하는 장면이 나타납니다.',
    ],
  },
];

export const PARENT_EMPATHY_ITEMS = [
  {
    index: '01',
    title: '방향성 부재에서 오는 막연함',
    teenQuote:
      '“다들 꿈이나 진로를 정한 것 같은데, 나는 뭘 좋아하고 잘하는지 아직 잘 모르겠어요. 자꾸 빨리 정하라고 하니까 더 막막해져요.”',
    context:
      '학년 전환기마다 입시 정보와 비교 기준은 쏟아지지만, 정작 진로 막막함 속에서 “내가 진짜 원하는 것”을 물어볼 틈이 없어 생각이 멈추곤 합니다. Step 02의 가치관·강점 탐색으로 막연한 호기심을 나만의 진로·선택 기준으로 정리합니다.',
  },
  {
    index: '02',
    title: '누군가 시켜야만 움직이는 수동적 학습',
    teenQuote:
      '“시키니까 책상 앞에 앉아 있기는 한데, 왜 이걸 해야 하는지 내 머리로 납득이 안 되니까 손에 잘 안 잡혀요.”',
    context:
      '학원이나 부모가 짜준 일정에 익숙해질수록 학습 미루기가 반복되고 스스로 조율하는 힘이 자라기 어렵습니다. Step 03·04에서 내가 납득한 목표를 세우고 행동·루틴 설계 및 점검 기준을 직접 만듭니다.',
  },
  {
    index: '03',
    title: '타인의 기준에 맞춘 불안과 위축',
    teenQuote:
      '“괜히 열심히 했다가 기대만큼 안 나오면 어쩌지 싶어서, 차라리 시작을 미루거나 안 하는 게 마음 편할 때가 있어요.”',
    context:
      '성적과 평가 시선에 오래 노출되면 과도한 긴장과 위축으로 작은 실패조차 두려워하며 시도를 피하게 됩니다. Step 01의 훈계·압박 없는 신뢰 관계 속에서 불안을 내려놓고, 내 속도로 다시 도전할 기준을 세웁니다.',
  },
];

export const UNIFIED_PROGRAM_STAGES: UnifiedProgramStage[] = [
  {
    step: '01',
    referenceSessions: '2~3회',
    title: '신뢰 관계 형성 및 상황 탐색',
    subtitle: '잔소리·평가 없이 마음의 문을 열고 현재 상태를 살피는 시간',
    description:
      '공부 압박이나 훈계 없는 1:1 대화로 내 속도와 생각을 존중받는 안전감을 먼저 만들고, 학년 전환기·학습 미루기·과도한 긴장 등 지금 흔들리는 실제 지점을 함께 파악합니다.',
    focusPoints: [
      '평가나 일방적인 지시가 아닌 대화를 통한 심리적 안전감과 신뢰 형성',
      '학습 미루기·진로 막막함·긴장 위축의 실제 걸림돌 단서 파악',
      '현재 하루 리듬과 학업·일상 에너지 흐름 객관적 점검',
    ],
  },
  {
    step: '02',
    referenceSessions: '2~3회',
    title: '자기 이해와 가치관 탐색',
    subtitle: '입시 기준이 아닌 나만의 강점과 진로 기준을 세우는 시간',
    description:
      '가치 카드 활동과 30개 핵심 강점 워크시트를 활용해 나만의 강점과 가치 기준을 구체화합니다. 이를 학교·가족·교우·학업 등 실제 생활에서 어떻게 활용할지 연결해 봅니다.',
    focusPoints: [
      '가치 카드 활동으로 선택과 어려움의 기준이 될 핵심 가치관 언어화',
      '30개 핵심 강점 워크시트를 통한 나만의 강점 도출',
      '학교·가족·교우·학업 속 가치와 강점 활용 가이드',
    ],
  },
  {
    step: '03',
    referenceSessions: '2~3회',
    title: '구체적 목표 설정',
    subtitle: '남이 시킨 계획이 아닌 내가 납득하는 방향 설계',
    description:
      '찾아낸 강점과 가치관을 바탕으로 학업·진로·일상에서 스스로 선택하고 책임질 수 있는 단기 과제와 중장기 목표, 현실적인 우선순위를 직접 구조화합니다.',
    focusPoints: [
      '타인의 기대가 아닌 나만의 기준에 맞춘 목표 선택',
      '이번 학기 단기 학습·탐색 과제와 중장기 진로 연결',
      '스스로 문제를 정의하고 우선순위를 세우는 현실적 목표 설계',
    ],
  },
  {
    step: '04',
    referenceSessions: '1~3회',
    title: '실행 계획 및 자기주도 행동',
    subtitle: '행동·루틴 설계 및 점검 기준을 세우는 실천 과정',
    description:
      '학원 과외나 시간표 관리가 아니라, 자기 기준 기반 실행·점검 프레임을 통해 작은 행동 실험을 실천하고 스스로 원인을 수정해 이어가는 점검 습관을 만듭니다.',
    focusPoints: [
      '행동·루틴 설계 및 점검 기준 직접 구성',
      '초기 걸림돌을 반영한 행동 실험 선택과 점검 기록',
      '미루기·흐트러짐을 스스로 조정하는 실행·점검 프레임 정착',
    ],
  },
];

export const PROGRAM_DELIVERABLES: ProgramDeliverable[] = [
  {
    index: '01',
    title: '나만의 가치관과 강점 정리',
    detailLines: [
      '진로·선택의 갈림길에서 스스로 꺼내 볼 수',
      '있는 나만의 강점·가치관 기준 정리',
    ],
  },
  {
    index: '02',
    title: '현재 겪는 어려움의 핵심과 변화 방향',
    detailLines: [
      '초기 세션에서 찾은 어려움·걸림돌 단서를',
      '행동 실험·점검 기록으로 잇는 변화의 궤적',
    ],
  },
  {
    index: '03',
    title: '스스로 세운 목표(단기·중장기)',
    detailLines: [
      '스스로 세운 기준으로 만든 단기 과제와',
      '중장기 진로·학습 목표',
    ],
  },
  {
    index: '04',
    title: '학업·일상 실행 계획 및 모니터링 기준',
    detailLines: [
      '자기 기준 기반 실행·점검 프레임으로',
      '세운 행동·루틴 설계 및 점검 기준',
    ],
  },
];

export const PARENT_COMMUNICATION_STEPS: ParentCommunicationStep[] = [
  {
    title: '시작 전 · 사전 소통 세션 (1회)',
    descriptionLines: [
      '현재 고민과 기대하는 변화, 진행 원칙(비밀 보장 범위 등)을',
      '함께 조율합니다.',
      '진행 과정에서 활용할 실제 양식과 구성도 함께 미리 보여드립니다.',
    ],
  },
  {
    title: 'Step 03 이후 · 중간 방향 공유 (이메일)',
    descriptionLines: [
      '대화 원문은 비공개로 지키며, 합의된 범위 내에서',
      '현재 흐름과 핵심 방향을 요약해 전달합니다.',
    ],
  },
  {
    title: '종료 후 · 마무리 소통 세션 (1회)',
    descriptionLines: [
      '과정을 통해 드러난 변화와 강점, 이후 가정에서 이어갈 수 있는',
      '지지 방법을 함께 나눕니다.',
    ],
  },
];

export const REFUND_POLICY_ITEMS: RefundPolicyItem[] = [
  {
    text: '정규 8회 과정(1,320,000원)은 장기 진행에 따른 패키지 할인 금액입니다.',
  },
  {
    text: '사전 소통 세션을 포함한 첫 세션 시작 전 취소 시 결제 금액 전액 환불됩니다.',
    highlight: '첫 세션 시작 전 취소 시 결제 금액 전액 환불',
  },
  {
    text: '‘시작 전 · 학부모 사전 소통 세션(1회)’을 진행한 뒤 학생 본 세션 시작 전 취소 시, 해당 사전 소통 세션 진행비(50,000원)를 차감한 잔액을 환불합니다.',
  },
  {
    text: '본 세션 중도 취소 시, 이미 진행된 학생 회차는 단회 정상가(회당 180,000원) 기준으로 정산하며 차액을 환불합니다. (예: 학생 2회 진행 후 취소 시 1,320,000원 - 360,000원 = 960,000원 환불 / 학부모 소통 세션 비용은 별도 중복 차감하지 않으며, 사후 소통 세션은 8회 완료 시 제공되는 마무리 세션으로 중도 취소 시 차감 항목이 아닙니다.)',
    highlight: '단회 정상가(회당 180,000원) 기준',
  },
  {
    text: '1회 체험(150,000원) 완료 후 정규 과정으로 전환해 1,170,000원을 결제한 경우, 중도 취소 시에는 전환 결제액(1,170,000원)을 기준으로 진행 회차를 정산합니다. (체험비는 별도 단회 완료 건으로 전액 환불 대상에서 제외되며, 남은 정규 회차 중 실제 진행된 회차를 차감합니다.)',
    highlight: '전환 결제액(1,170,000원)을 기준',
  },
  {
    text: '정산 후 잔여 금액이 없는 경우(정규 결제 기준 총 7회 이상 진행 또는 전환 결제 기준 잔액 소진 시) 또는 유효기간 만료로 회차가 소멸된 경우 별도의 환불 금액은 발생하지 않습니다.',
  },
  {
    text: '계좌이체 결제는 정산 확인 후 영업일 기준 3일 이내 계좌로 환불하며, 카드 결제는 결제 수단 및 PG사 정책에 따라 부분 취소 또는 정산 후 재결제로 처리될 수 있습니다.',
  },
  {
    text: '세션 일정 변경 및 취소는 시작 48시간 전까지 안내해 주셔야 하며, 사전 공지 없이 취소하거나 불참(노쇼)하는 경우 해당 회차가 진행된 것으로 간주해 차감됩니다. (단, 사고·입원 등 불가피한 사유는 증빙 또는 확인 후 차감하지 않습니다.)',
    highlight: '48시간',
  },
  {
    text: '코치 사정으로 세션이 취소되거나 과정이 중단되는 경우, 유효기간과 무관하게 미진행 회차에 대해서는 전액 환불합니다.',
  },
  {
    text: '정규 8회 과정의 유효기간은 청소년 1:1 첫 세션 시작일로부터 3개월입니다. 기간 내 미진행 회차는 소멸되며, 시험 기간·방학·질병 등 불가피한 사유로 사전에 합의된 경우에 한해 최대 4주까지 연장할 수 있습니다.',
  },
];

export const PROGRAM_OPTIONS: ProgramOptionItem[] = [
  {
    label: '사전 체험',
    title: '먼저 경험해 보는 1회 코칭·멘토링',
    description:
      '4단계 정규 과정을 시작하기 전, 청소년이 Thinking Partner와의 대화를 먼저 경험해 보고 방향과 필요성을 확인해 보는 단회 세션입니다.',
  },
  {
    label: '사후 연계',
    title: '과정 이후 필요 시 이어가는 연계 코칭',
    description:
      '4단계 여정을 마친 뒤에도 학기 전환기나 새로운 목표 설정, 실행 점검이 필요할 때 부모님이나 청소년이 원할 때마다 추가로 선택할 수 있습니다.',
  },
];

export const TEEN_EXPLORATION_CARDS: TeenKeywordCard[] = [
  {
    id: 'my-standard',
    keyword: '나만의 기준',
    subtitle: '남들 말에 휘둘리지 않고 내 생각으로 고르고 싶어요',
    coachQuestion:
      '최근에 “남들은 다 좋다고 하는데, 내 마음엔 별로 안 와닿네”라고 느꼈던 순간이 있었나요?',
    insight:
      '남의 기준이 불편해졌다는 건, 이제 내 안의 진짜 기준이 자라기 시작했다는 가장 건강한 신호예요.',
    weeklyExperiment:
      '이번 주 내가 내리는 선택 중 딱 2가지만, 남의 시선 대신 “내가 진짜 원하는지” 먼저 물어서 결정해 보기',
  },
  {
    id: 'curiosity',
    keyword: '호기심 탐험',
    subtitle: '왜 그런지 궁금한 게 생기면 자꾸 파고들고 싶어요',
    coachQuestion:
      '시험이나 숙제와 전혀 상관없는데도, 시간 가는 줄 모르고 찾아봤던 주제는 무엇이었나요?',
    insight:
      '사소해 보이는 호기심의 조각들을 연결하면, 교과서 밖에서 내가 살아 움직일 수 있는 진로의 단서가 보입니다.',
    weeklyExperiment:
      '요즘 가장 궁금한 키워드 1개를 골라, 15분만 관련 영상이나 아티클 2개를 찾아 메모해 보기',
  },
  {
    id: 'relationship',
    keyword: '관계와 소통',
    subtitle: '친구·가족과 부딪히지 않고 내 마음을 잘 전하고 싶어요',
    coachQuestion:
      '가까운 사람에게 꼭 하고 싶었던 말인데, 괜히 어색하거나 싸울까 봐 삼켰던 이야기가 있나요?',
    insight:
      '내 소통 스타일과 상대의 스타일이 다르다는 걸 알면, 관계에서 나 자신을 잃지 않으면서도 편안하게 대화할 수 있어요.',
    weeklyExperiment:
      '이번 주 가까운 친구나 가족에게 내가 고마웠던 점이나 바라는 점 하나를 짧은 문장으로 직접 전해 보기',
  },
  {
    id: 'goal-action',
    keyword: '목표와 실행',
    subtitle: '생각은 많은데 막상 시작하고 끝까지 가는 게 어려워요',
    coachQuestion:
      '해야겠다고 마음먹었다가 자꾸 미루게 되는 일은, 너무 커서 막막한 건가요 아니면 재미가 없어서인가요?',
    insight:
      '의지가 약한 게 아니라, 지금 내 하루에 맞는 크기로 목표를 쪼개는 ‘설계 방법’을 아직 안 맞춰봤을 뿐이에요.',
    weeklyExperiment:
      '미뤄둔 할 일 하나를 ‘지금 당장 10분 안에 끝낼 수 있는 첫 조각’으로만 쪼개서 오늘 해치워 보기',
  },
  {
    id: 'my-pace',
    keyword: '나다운 속도',
    subtitle: '조급함에 쫓기지 않고 내 리듬을 지키며 가고 싶어요',
    coachQuestion:
      '하루 중 가장 마음이 편안해지고 “아, 나 지금 괜찮다”고 느껴지는 나만의 시간과 공간은 언제인가요?',
    insight:
      '남들의 빠른 속도를 흉내 내다 지치기보다, 내가 오래 달릴 수 있는 고유한 리듬을 찾는 것이 훨씬 멀리 가는 길입니다.',
    weeklyExperiment:
      '하루 중 15분은 스마트폰 알림을 끄고, 아무와도 비교하지 않는 나만의 휴식·정리 시간으로 확보해 보기',
  },
  {
    id: 'new-challenge',
    keyword: '새로운 도전',
    subtitle: '실수할까 봐 망설이기보다 작은 시도라도 해보고 싶어요',
    coachQuestion:
      '“실패해도 아무도 뭐라 안 한다면” 이번 달에 제일 먼저 살짝 건드려 보고 싶은 일은 뭔가요?',
    insight:
      '도전은 거창한 성공을 걸고 뛰는 게 아니라, 나에게 맞는지 확인해 보는 가벼운 ‘실험 데이터’를 모으는 과정이에요.',
    weeklyExperiment:
      '평소 “나랑 안 맞을 것 같아” 하며 피해왔던 작은 활동이나 경험 하나를 딱 1회만 가볍게 시도해 보기',
  },
];

export const CREDENTIAL_GROUPS: CredentialGroup[] = [
  {
    category: '코칭 자격',
    title: '한국코치협회 인증 코치 (KAC)',
    description: '질문과 경청으로 청소년의 사고를 확장하는 전문 코칭 자격',
  },
  {
    category: '심리·행동 진단 도구',
    title: '버크만(The Birkman Method®) · FIRO-B® · TKI®',
    description: '내면 욕구와 강점, 관계 소통 방식, 갈등 대처 성향의 과학적 탐색',
  },
  {
    category: '사고·실행 역량',
    title: '문제 해결 프로세스(PSP) · 퍼실리테이션 & 식스시그마 그린벨트',
    description: '복잡한 과제를 실행 가능한 단위로 구조화하는 문제 해결 훈련',
  },
];

export const ACADEMIC_LIST: AcademicItem[] = [
  {
    institution: '부산과학고등학교',
    detail: '',
  },
  {
    institution: '서울대학교',
    detail: '건축학 학사',
  },
  {
    institution: 'UC Berkeley',
    detail: 'M.S. in Engineering & Project Management',
  },
  {
    institution: '중앙대학교',
    detail: '심리학 학사',
  },
];

export const FAQ_LIST: FaqItem[] = [
  {
    id: 'faq-diff',
    category: '프로그램 차별점',
    question: '일반 입시·진로 컨설팅이나 학습 관리 학원과는 무엇이 다른가요?',
    answer:
      '입시 컨설팅은 목표 대학과 성적을 기준으로 전략을 짜주고, 학습 관리 학원은 정해진 과제를 수행하도록 점검합니다. PARTNER IN THINKING은 성적이나 공부 잔소리를 하지 않습니다. 그보다 앞서 “나는 무엇을 중요하게 여기며, 왜 이 공부를 스스로 해보고 싶은가”라는 내면의 기준과 자기주도적 사고 체계를 함께 만듭니다. 심리학·건축학·프로젝트 매니지먼트의 학문적 기반과 23년의 현장 문제 해결 경험을 결합해, 청소년이 스스로 방향을 세우고 실행까지 이어가도록 돕는 Thinking Partner입니다.',
  },
  {
    id: 'faq-reluctant',
    category: '진행 방식',
    question: '청소년이 코칭·멘토링을 어색해하거나 시큰둥할 때는 어떻게 진행되나요?',
    answer:
      '어른의 조언이나 잔소리에 지쳐 마음을 닫은 청소년일수록 첫 만남에서 무리하게 고민을 말하라고 요구하지 않습니다. Step 01에서 가벼운 대화와 키워드 탐색으로 심리적 안전감을 먼저 형성해 “여기는 나를 평가하거나 훈계하는 곳이 아니구나”라고 느끼게 한 뒤, Thinking Partner가 청소년의 속도와 스타일대로 편안하게 생각을 꺼낼 수 있도록 함께합니다.',
  },
  {
    id: 'faq-sessions',
    category: '회차 및 커리큘럼',
    question: '단계별 회차(참고용)는 청소년의 상황에 따라 어떻게 달라지나요?',
    answer:
      '안내된 4단계 흐름 — 신뢰 관계 형성 및 상황 탐색(2~3회), 자기 이해와 가치관 탐색(2~3회), 구체적 목표 설정(2~3회), 실행 계획 및 자기주도 행동(1~3회) — 은 표준 여정을 이해하기 쉽게 나눈 참고 기준입니다. 마음이 열리는 데 시간이 더 필요한 청소년도, 실행 루틴 정착에 더 집중하고 싶은 청소년도 있으므로 모든 회차는 청소년의 상태와 속도에 맞춰 유연하게 조율됩니다.',
  },
  {
    id: 'faq-confidential',
    category: '비밀 보장 및 부모 소통',
    question: '비밀 보장과 부모님과의 소통·브리핑은 어떤 방식으로 이루어지나요?',
    answer:
      '청소년이 자신의 Thinking Partner를 온전히 신뢰하고 솔직한 이야기를 나누려면 세션 내 비밀 보장이 무엇보다 중요합니다. 청소년의 심리적 안전과 신뢰 보호를 위해 대화 원문과 세부 기록 시트는 비공개가 원칙이며 보호자께도 그대로 전달되지 않습니다. 대신 ‘시작 전 · 사전 소통 세션’에서 진행 원칙과 활동지·기록지 구성을 함께 조율하고, Step 03 이후 이메일 중간 요약과 ‘종료 후 · 마무리 소통 세션’을 통해 합의된 범위 내에서 가치관·강점의 방향, 행동 실험과 변화의 흐름, 가정에서의 응원 포인트를 균형 있게 공유해 드립니다.',
    exceptionNote: {
      title: '안전·위기 신호에 대한 예외 원칙',
      body: '자해·자살 언급, 극심한 번아웃, 일상·학업 기능의 급격한 붕괴 징후 등 청소년의 안전과 직결되는 위기 신호가 포착되는 경우에는 비밀 보장의 예외로 둡니다. 이때는 사전 소통 세션에서 합의된 안내 프로토콜에 따라 보호자께 신속하고 신중하게 상황을 알리고, 필요한 전문 기관 연계 등 안전한 대응을 우선합니다.',
    },
  },
];
