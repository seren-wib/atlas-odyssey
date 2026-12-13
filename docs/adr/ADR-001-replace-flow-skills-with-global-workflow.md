## ADR-001 repo 전용 flow skill과 Google Docs 원본을 전역 workflow skill과 레포 단계 문서로 교체

- Status: Accepted, 2026-12-13 (seren-wib 결정)

### Context

중간 발표(`v0.1.0`, 2026-11-05)까지 이 레포는 자기만의 workflow를 썼다.

- 작업 규칙: 레포 안 Claude Code skill 5개(`flow-start` → `flow-work` → `flow-ship` → `flow-review` → `flow-finish`, 합계 254줄)가 issue·브랜치·커밋·PR·머지를 단계별로 지시했다. 이 skill은 이 레포에서만 load됐다.
- 문서: 계획서, SRS 초안, AI workflow 문서의 원본이 Google Drive의 Google Docs였고 레포에는 `README.md` 링크만 있었다.
- 기록: 이슈마다 `docs/reports/N-<요약>.md` 보고서를 썼다.

2026-11-05 이후 seren-wib의 다른 프로젝트에서 같은 일을 하는 전역 skill(`pr-workflow`, `project-docs`)이 만들어졌고, 2026-11-05~2026-12-13 dotfiles 레포에서 두 skill을 바꾼 커밋이 90개였다. 같은 기간 이 레포의 flow skill은 그대로였다(flow skill을 바꾼 커밋은 레포 전체 history에서 12개). 그 결과 세 가지 문제가 생겼다.

1. 규칙 원본이 둘이다. 전역 skill에서 고친 규칙(한 번에 PR 하나, `test` → `feat` 커밋 순서, PR 본문 template, 결정 출처 표시)이 이 레포에는 들어오지 않았다. 레포를 다시 열면 Claude는 11월 규칙대로 일한다.
2. 문서 원본이 git 밖에 있다. Google Docs 변경은 커밋에 남지 않아서 PR 하나에서 문서와 코드를 같이 review할 수 없고, Claude가 diff로 문서를 고칠 수 없다.
3. 문서에 정해진 섹션이 없다. 중간 제출 문서는 자유 형식이라 빠진 섹션을 찾을 기준이 없었다.

최종 심사의 "프롬프팅 및 트러블슈팅"(40%)은 프롬프트를 어떻게 개선했는지를 본다(`docs/competition-rules.md`). AI에게 주는 지시를 어떻게 바꿨는지가 그 근거가 되므로 이 교체를 커밋과 이 기록으로 남긴다.

### Decision

레포 전용 flow skill 5개를 `docs/archive/flow-skills/`로 옮겨 더 이상 load되지 않게 하고, 작업 규칙은 전역 `pr-workflow`, 문서 규칙은 전역 `project-docs`를 따른다. 단계 문서는 레포 `docs/specs/`가 원본이고, seren-wib가 template에서 처음부터 다시 쓴다(seren-wib 결정).

문서 범위는 `project-docs`의 작은 tool 기준 최소 섹션이다: SPMP 1, 2, 3, 5.1, 7, 8, SRS, SQAP·SCMP 최소 섹션. SDD, STP, SIP, SMP는 이번에 만들지 않는다(seren-wib 결정).

### Alternatives

- 레포 flow skill 유지: 전역 skill과의 차이를 손으로 계속 옮겨야 한다. 11월 이후 90개 커밋의 차이가 이미 생겼고, 최종 제출(2026-12-14 23:59)까지 그 차이를 옮길 시간이 없다. (2026-12-13 변경. 이전에는 "최종 발표(2026-12-23 예정)"였다. README의 잠정 날짜였고 실제 제출 마감은 2026-12-14다.)
- flow skill을 전역 규칙에 맞게 고쳐서 유지: 원본이 둘인 문제가 그대로 남는다. 다음에 전역 skill이 바뀌면 다시 어긋난다.
- 8종 문서 전체 세트(SPMP, SQAP, SCMP, SRS, SDD, STP, SIP, SMP): 원칙상 DB가 있으면 전체 세트지만, 최종 제출까지 하루 동안 문서만 쓰고 구현을 못 할 위험이 크다. (2026-12-13 변경. 이전에는 "발표까지 10일"이었다.)
- Google Docs 원본 유지: 위 문제 2가 남는다. 중간 제출 Google Docs는 제출 기록으로 Drive에 그대로 둔다.

### Consequences

- maintainability: 규칙 원본이 전역 skill 하나라서, 다른 프로젝트에서 고친 규칙이 이 레포에도 바로 적용된다.
- testability: 문서가 레포에 있어서 문서 변경도 PR diff로 review하고, requirement ID를 test 이름과 연결할 수 있다.
- dependency: 이 레포의 작업 방식이 seren-wib의 dotfiles(`~/.claude/skills/`)에 의존한다. dotfiles가 없는 환경에서는 규칙이 load되지 않는다.
- 비용: 기존 Google Docs 내용은 옮기지 않고 다시 쓴다. 문서 범위를 최소 섹션으로 줄인 대신 SDD·STP가 없어서 설계와 test 계획은 구현 PR 본문과 test 코드에 남는다.
- 기존 `docs/reports/` 보고서는 history로 둔다.
