/** 프로젝트(src/content/career) 밖의 이력 정보. 홈, 경력, 이력서 PDF가 함께 씁니다. */
export const profile = {
  name: "박세환",
  headline: "박세환, 백엔드 개발자",
  role: "백엔드 개발자",
  intro:
    "NHN Cloud에서 월 3~4억 건 규모의 Email 서비스와 통합 메시지 플랫폼을 개발하고 운영합니다. Email 하루 발송량이 600만 건에서 최대 3,800만 건으로 느는 동안 처리량을 함께 키웠습니다. 느려진 원인을 찾아 숫자로 확인하고 고치는 일을 주로 합니다.",
  email: "gehwan96@gmail.com",
  github: "https://github.com/gehwan96",
  site: "https://gehwan96.github.io",
};

export const companies = [
  {
    name: "NHN Cloud",
    team: "메시징플랫폼개발팀",
    start: "2022.02",
    end: undefined,
  },
  { name: "LG CNS", team: undefined, start: "2021.01", end: "2022.02" },
];

/** 쓸 수 있는 상품 이름. 화면에서는 최근에 시작한 일이 있는 상품부터 보여 줍니다. */
export const products = [
  "Email",
  "Notification Hub",
  "카카오톡 비즈메시지",
  "웹훅",
  "공통 인프라",
  "LG U+ 차세대 시스템",
] as const;

export const highlights = [
  {
    value: "3,800만 건",
    label: "Email 하루 최대 발송량. 600만 건에서 늘어나는 동안 처리량 개선",
  },
  { value: "63% 단축", label: "알림톡 발송 API 평균 응답 시간" },
  {
    value: "수 시간 → 30초",
    label: "가장 늦게 나간 웹훅의 지연 시간 (밀린 날과 배포 다음 날)",
  },
];

export const aiSteps = [
  {
    date: "2026.02",
    title: "Claude Code 도입",
    text: "플러그인과 hooks로 개인 작업 흐름을 정리",
  },
  {
    date: "2026.10",
    title: "PR 지표 자동 수집",
    text: "리뷰와 merge 시간을 모아 주간 리포트로 공유",
  },
  {
    date: "2026.10",
    title: "공통 개발 절차",
    text: "저장소 3곳에서 설계부터 PR까지 같은 방식으로 진행",
  },
  {
    date: "2026.12",
    title: "이메일 운영 MCP 서버",
    text: "조회와 진단 도구 18개, 설정 변경은 사람이 승인",
  },
];

export const awards = [
  { title: "NHN 사내 AI 스프린톤 1등", date: "2026" },
  { title: "CKA (Certified Kubernetes Administrator)", date: "2026.01" },
  { title: "SQLD (SQL 개발자)", date: "2020" },
];

export const skills = [
  { name: "백엔드", items: "Java 8~25, Kotlin, Spring Boot 2~4" },
  { name: "데이터", items: "MySQL, MongoDB, JPA, MyBatis, QueryDSL" },
  { name: "인프라", items: "Kubernetes, Helm, Nginx, RabbitMQ" },
  { name: "운영", items: "Jenkins, GitHub Actions, SonarQube, Grafana" },
  { name: "설계, 테스트", items: "Hexagonal Architecture, OpenAPI 3, JUnit 5" },
  { name: "AI 도구", items: "Claude Code, Codex" },
];
