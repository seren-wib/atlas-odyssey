## 2. CM Management

### 2.1 Organization and Responsibilities

<!-- 변경 승인 조직. CCB 구성의 유일한 원본이고, 다른 문서는 여기를 가리킨다. CCB는 팀이 아니라 board다. 의장은 개발자(팀 project면 팀장)이고 구성원은 개발자, PM, ARCH, QA이며 scope가 바뀌는 변경에는 PO가 들어온다. CCB 행의 담당 칸에 구성원을, 승인 권한 칸에 무엇을 승인하는지(baseline 뒤 변경, baseline을 바꾸는 ADR, release 범위)를 적는다. 1인 project(SPMP 5.1 역할 배정 표의 담당 값이 하나)면 그 담당이 CCB의 모든 자리와 configuration manager를 겸한다고 쓴다. configuration manager는 CM·Release 담당이다. merge 권한은 개발자에게 있다. 아래 세 위임 행은 개발자가 맡긴 merge 승인이고, 담당 칸에 맡은 사람을, 승인 권한 칸에 맡긴 범위(PR class, 경로, 조건)를 적는다. 맡기지 않은 행은 "해당 없음. 개발자가 직접 merge한다". 팀별 책임은 SPMP 5.1 RACI, 필수 reviewer는 4.5가 원본이다. -->

| 역할 | 담당 | 승인 권한 |
| --- | --- | --- |
| CCB (configuration control board) | seren-wib (의장, 단독) | baseline 뒤 변경, baseline을 바꾸는 ADR, release 범위 |
| configuration manager | DEV | 브랜치·tag·CI 설정 작성. 머지는 하지 않는다 |
| feature PR merge 위임 (QC) | 해당 없음. 개발자가 직접 merge한다 | - |
| small PR 머지 위임 (구현 팀) | 해당 없음. 개발자가 직접 merge한다 | - |
| content PR merge 위임 (CONTENT, PO review 뒤) | 해당 없음. content PR이 없다 | - |

### 2.2 Policies and Rules

<!-- 규칙 본문은 CONTRIBUTING.md가 원본이고 여기는 색인이다. -->

| 규칙 | 원본 |
| --- | --- |
| commit message | CONTRIBUTING.md "커밋 컨벤션" (Conventional Commits, 영어) |
| PR | CONTRIBUTING.md 첫 문단 (한 번에 PR 하나) |
| 머지 방식 | CONTRIBUTING.md "머지 방식" (rebase merge만) |
| commit·push 권한 | CLAUDE.md "GitHub" (`main` 직접 커밋·push 금지) |

### 2.3 Tools

<!-- project 진행 tool 전체는 SPMP 3.2가 원본이다. -->

| 용도 | tool | 비고 |
| --- | --- | --- |
| version control | git, GitHub `seren-wib/atlas-odyssey` (public) | |
| issue·PR | GitHub, `gh` CLI | |
| CI | GitHub Actions | `.github/workflows/ci.yml` |
| release | git tag, wrangler | 9 |
| docs sync | 해당 없음. Google Docs sync를 설정하지 않았다 | |
