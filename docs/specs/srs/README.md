# atlas-odyssey Software Requirements Specification (SRS)

작성일 2026-12-14. 학습 지도(job family → 직업 radial skill tree), 학습 순서, 근거 기록(직접 기록, AI 제안, AI 문답)의 requirement를 다룬다. 이 문서는 구현(PR #26, #27, #29, #31, #33, 2026-12-14) 뒤에 배포본과 코드를 기준으로 작성했다. 원래 순서(SRS 확정 → 구현)를 지키지 못한 것은 SQAP 7.5에 non-conformance로 기록했다. requirement에는 ID를 부여하고, 테스트 이름과 PR 본문은 그 ID를 인용한다. SDD는 만들지 않으므로(ADR-001) 이 문서 다음 단계 문서는 없다.

Google Docs: 없음 (sync 미설정)
소유: Requirements (변경 요청: issue label `team:req`)

| file | 내용 | ID |
| --- | --- | --- |
| [1-overview.md](1-overview.md) | Overview | |
| [2-domain.md](2-domain.md) | Domain Requirements | DR-1 ~ DR-5 |
| [3-functional/](3-functional/README.md) | Functional Requirements | FR-1 ~ FR-19 |
| [4-nonfunctional.md](4-nonfunctional.md) | Non-functional Requirements | NFR-1 ~ NFR-8 |
| [5-use-cases.md](5-use-cases.md) | Use Cases | UC-1 ~ UC-5 |
| [6-interfaces.md](6-interfaces.md) | External Interfaces | |
| [7-decisions.md](7-decisions.md) | Decisions and Open Issues (docs/adr/ 참조) | |
