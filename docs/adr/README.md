# atlas-odyssey Architecture Decision Records (ADR)

작성일 2026-12-13. 프로젝트의 모든 결정(범위, 일정, 비용, 제품, requirement policy, 기술 선택, process)을 결정 하나에 파일 하나로 모은 곳이다. 단계 문서의 결정 section(SPMP 8, SRS 7, SDD 12)은 번호만 남기고 여기를 가리킨다.

Google Docs: <link>
소유: ADR 파일은 그 결정 영역을 소유한 팀이 쓰고, 이 index는 PM이 관리한다(변경 요청: issue label `team:pm`). baseline을 바꾸는 ADR은 CCB가 승인한다(SCMP 2.1).

<!-- file 이름은 ADR-NNN-<slug>.md(slug는 English kebab-case). 번호는 프로젝트 전체에서 하나로 이어 매기고 다시 쓰지 않는다. ADR 번호는 머지 직전에 맞춘다. 미결은 상태 Proposed로 둔다. 결정 영역은 결정이 속한 문서와 section(SPMP 2, SRS 4, SDD 6, SCMP 4.2 같은 것)이고, 그 section을 소유한 팀이 ADR을 쓴다(SPMP 5.1 문서별 소유 표). 새 ADR은 맨 아래 행에 추가한다. ADR 파일은 Status, Context, Decision, Alternatives, Consequences 다섯 항목이다(ADR-001 template). -->

| ID | 제목 | 상태 | 결정 영역 | 날짜 |
| --- | --- | --- | --- | --- |
| [ADR-001](ADR-001-replace-flow-skills-with-global-workflow.md) | repo 전용 flow skill과 Google Docs 원본을 전역 workflow skill과 레포 단계 문서로 교체 | Accepted | SPMP 3.1 | 2026-12-13 |
| [ADR-002](ADR-002-switch-to-github-flow.md) | Git Flow 간소화를 GitHub Flow로 교체 | Accepted | SCMP 4.2 | 2026-12-13 |
| [ADR-003](ADR-003-drop-level-recording.md) | 항목별 수준(lv 1~4) 기록을 범위에서 제외 | Accepted | SPMP 2 | 2026-12-13 |
| [ADR-004](ADR-004-job-family-skill-tree.md) | 학습 지도를 job family → 직업 radial skill tree 두 단계로 구성 | Accepted | SPMP 2 | 2026-12-13 |
| [ADR-005](ADR-005-go-serverless.md) | 배포를 VM 서버에서 서버리스로 교체 | Accepted | SPMP 3.2 | 2026-12-13 |
| [ADR-006](ADR-006-cloudflare-workers-d1.md) | 서버리스 platform을 Cloudflare Workers + D1로 결정 | Accepted | SPMP 3.2 | 2026-12-14 |
| [ADR-007](ADR-007-react-single-user.md) | frontend는 React + Vite, 사용자는 seren-wib 1인으로 결정 | Accepted | SPMP 2 | 2026-12-14 |
| [ADR-008](ADR-008-paste-input-claude-api.md) | AI 제안 입력은 텍스트 붙여넣기, 호출은 Worker에서 Claude API로 | Accepted | SPMP 2 | 2026-12-14 |
