## 2. Objectives and Scope

<!-- 목표 몇 문장. -->

여러 기술을 넓고 얕게 익히는 방식으로는 경쟁력을 갖추기 어렵고, 기업 취업에도 불리하다. 그러나 seren-wib를 포함한 학생은 어떤 목표를 세우고 어떤 과정으로 학습해야 하는지 모른다. 이 project는 이 문제를 풀기 위해 시작했다.

이 project는 학생이 배운 것을 기술 항목 지도 위에 근거와 함께 기록하고, 아직 비어 있는 항목으로 다음 학습 과정을 정하게 한다. 지도의 기술 항목은 seren-wib가 이전 project(my-status)에서 이미 추출한 항목을 기반으로 만든다.

### 2.1 In Scope

- job family 5개를 고르는 첫 화면과 직업별 radial skill tree 지도 (ADR-004)
- 직업별 학습 순서와 다음 단계 시작, 여러 직업이 공유하는 section 목록
- section의 항목과 근거 보기, 직접 근거 남기기
- 붙여넣은 글에서 AI가 근거를 제안하고 사용자가 확인하는 기능 (ADR-008)
- 항목 하나를 AI가 질문으로 확인하고 통과하면 요약을 근거로 저장하는 기능
- Cloudflare Workers + D1 배포 (ADR-005, ADR-006)
- 대회 제출물: 최종 보고서 8쪽, 시연 영상 1~3분

### 2.2 Out of Scope

- 항목별 수준(lv 1~4) 기록: 하지 않는다 (ADR-003).
- login, 여러 사용자: 하지 않는다. 사용자는 seren-wib 1인이다 (ADR-007).
- 커밋·블로그 URL을 직접 읽어오는 연동: 하지 않는다. 입력은 붙여넣기다 (ADR-008).
- 근거 수정·삭제: 이번 범위에서 하지 않았다. 다음 차수 후보다.
- 지도 항목 추출: 이전 project(my-status)가 맡았고, 이 project는 그 결과를 seed로 쓴다.
- SDD, STP, SIP, SMP: 만들지 않는다 (ADR-001).

### 2.3 Product Acceptance

- 승인자: seren-wib (PO 겸 개발자)
- 기준: SRS의 Must requirement가 배포본에서 동작하고, `main`의 CI(type check, test)가 통과하며, 시연 영상이 기록 방법 세 가지(AI 문답, 직접 기록, AI 제안)를 보여준다. STP는 만들지 않으므로(ADR-001) 확인 결과는 SQAP 7.3 gate log에 남긴다.
