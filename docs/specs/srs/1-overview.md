## 1. Overview

### 1.1 Purpose

atlas-odyssey는 개발자가 배운 것을 직업 roadmap 지도 위에 근거와 함께 기록하는 개인 학습 지도다. 이 문서는 그 web app이 해야 하는 일(FR), 지켜야 하는 조건(NFR), 업무 규칙(DR)을 정한다. 읽는 사람은 seren-wib와 Claude이고, 대회(CUVIC 바이브 코딩 대회) 심사에서 결과물의 범위를 확인하는 근거로도 쓴다.

### 1.2 Stakeholders

| 역할 | 누구 | 관심사 |
| --- | --- | --- |
| 학습자 (유일한 사용자) | seren-wib | 지금 무엇을 알고 무엇이 남았는지, 다음에 무엇을 배울지 |
| 개발자 | seren-wib | 범위, 마감(2026-12-14 23:59), 배포 비용 |
| 개발 협업 | Claude | requirement를 test로 바꿀 수 있을 만큼 구체적인 문장 |
| 심사 | CUVIC 바이브 코딩 대회 심사위원 | 시연 가능한 기능, AI 활용 방식 |

### 1.3 Definitions

- **job family**: 직업을 묶는 상위 분류. AI·Data, Web·Mobile, Infra·Security, Game, Product·People 5개다.
- **직업 (role)**: 지도에서 가지 하나. leaf node가 직업이다. 29개다.
- **PART**: 직업 roadmap의 큰 단계. section을 묶는다.
- **section**: 가지 위의 node 하나. 학습 순서의 단계 하나다. 451개다.
- **항목 (item)**: section 안의 학습 단위. 근거는 항목에 붙는다. 3,287개다.
- **근거 (evidence)**: 항목을 익혔다는 기록. 발췌(excerpt)와 이유(reason)로 이루어진다.
- **AI 제안**: 붙여넣은 글에서 Claude가 근거 후보를 찾아 돌려주는 기능.
- **AI 문답 (tutor)**: Claude가 항목 하나를 질문으로 확인하고 통과 여부를 판정하는 기능.

### 1.4 Assumptions, Constraints and Dependencies

- 사용자는 seren-wib 1인이고 login이 없다(ADR-007).
- 직접 관리하는 서버(VM)를 두지 않는다. API와 frontend는 Cloudflare Workers 하나, DB는 D1이다(ADR-005, ADR-006).
- AI 기능은 Claude API(model `claude-opus-5-5`)에 의존한다. key는 Worker secret `ANTHROPIC_API_KEY`에만 둔다(ADR-008).
- 지도 data(직업, section, 항목)는 seren-wib의 이전 project(my-status)에서 추출한 roadmap을 seed로 넣는다(`db/seed.sql`).
- 항목별 수준(lv 1~4)은 기록하지 않는다(ADR-003).
- 대회 규칙(`docs/competition-rules.md`)의 제출 마감 2026-12-14 23:59 안에 배포본이 동작해야 한다.

### 1.5 Product Perspective and Functions

- 독립 web app이다. 외부 system은 Claude API 하나다.
- 지도: job family 선택, 직업 radial skill tree (FR-1 ~ FR-5)
- 학습 순서: 직업별 순서와 다음 단계, 공유 section (FR-6 ~ FR-8)
- section과 직접 기록 (FR-9 ~ FR-11)
- AI 제안 (FR-12 ~ FR-14)
- AI 문답 (FR-15 ~ FR-18)
- 공통 error 처리 (FR-19)

### 1.6 User Characteristics

| 사용자 | 숙련도 | 사용 환경 | 비고 |
| --- | --- | --- | --- |
| seren-wib | 컴퓨터공학 학부생, web 개발 경험 있음 | desktop browser (1280px 이상), 공부한 날 수시 | 화면 문구는 한국어, 기술 항목 이름은 영어 원문 |
