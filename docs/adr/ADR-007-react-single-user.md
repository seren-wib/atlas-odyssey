## ADR-007 frontend는 React + Vite, 사용자는 seren-wib 1인으로 결정

- Status: Accepted, 2026-12-14 (Opus 5.5 결정, seren-wib 위임)

### Context

CLAUDE.md는 기술 스택을 설계(SDD) 단계에서 정한다고 했지만 ADR-001에서 SDD는 만들지 않기로 했다. 그래서 frontend stack을 정할 문서가 없었다. 화면은 job family 지도, radial skill tree, section 펼침, AI 제안 확인이고(ADR-004), 모두 SVG 노드와 선택 상태를 다룬다. 최종 제출 마감은 2026-12-14 23:59다.

### Decision

- frontend는 React + TypeScript, 빌드는 Vite로 한다. 빌드 결과는 Worker가 정적 파일로 제공한다(ADR-006).
- 사용자는 seren-wib 한 명이다. 회원가입과 login은 만들지 않는다.

### Alternatives

- 프레임워크 없는 HTML + JS: 노드 선택, panel 전환 같은 화면 상태를 직접 DOM으로 동기화해야 한다.
- Next.js: server rendering과 routing 규칙이 추가되고, Workers에서 실행하려면 adapter가 필요하다.
- 다중 사용자 + login: 인증, 사용자별 데이터 분리, 세션 관리가 추가되어 마감 안에 끝낼 수 없다.

### Consequences

- maintainability: 화면을 component 단위로 나눠 노드·panel을 따로 고친다.
- testability: component는 Vitest + Testing Library로 테스트한다.
- dependency: React와 Vite에 묶인다.
- 1인용이라 배포 URL을 아는 사람은 누구나 기록을 저장할 수 있다. 쓰기 API 보호는 시연 뒤 다시 정한다.
