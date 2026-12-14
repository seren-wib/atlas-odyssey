## 4. Configuration Change Control

### 4.1 Change Procedure

<!-- issue → branch → PR → review → merge → (gate면) baseline 순서로 적는다. PR은 4.3의 class에 따라 갈린다. feature PR: 구현 팀이 label `team:qc`를 붙여 PR을 열고 QC에게 review를 요청한다. QC가 test해서 통과하면 merge하고, 실패하면 PR에 comment로 결과를 남기고 구현 팀이 고친다. small PR: required CI check(STP 7.2)가 통과하면 구현 팀이 merge하고 QC를 거치지 않는다. content PR(content directory만 바뀜): required CI check와 PO의 `[PO review]` comment 뒤 CONTENT가 merge한다. merge 권한은 개발자(팀 project면 팀장)에게 있고, 다른 역할에 맡긴 범위는 SCMP 2.1에 적는다. 맡기지 않았으면 merge 전에 개발자에게 묻는다. QA는 PR마다 관여하지 않는다. PR 본문에는 `Class: small`, `Class: feature`, `Class: content` 중 하나, `Owner: <팀>`, `Review: <팀> (<결과>)`를 적는다. -->

1. issue를 만든다(`gh issue create`).
2. `main`에서 `feature/<issue 번호>-<요약>` 브랜치를 딴다.
3. TDD로 커밋한다: 실패하는 test 커밋(`test(...)`) → 구현 커밋(`feat(...)`) → 필요하면 `refactor(...)`.
4. PR을 열고 본문 마지막에 `Closes #<issue 번호>`를 적는다.
5. GitHub Actions CI(`tsc -b`, `vitest run`)가 통과하면 seren-wib가 diff를 보고 rebase merge한다. 브랜치는 머지 직후 지운다.
6. 로컬 `main`을 `git merge --ff-only`로 맞추고, 배포가 필요하면 `npm run deploy`를 실행한다(9).

PR class 구분(small, feature, content)은 이 project에서 쓰지 않는다. 담당이 seren-wib와 DEV 둘뿐이라 모든 PR이 같은 절차를 거친다.

### 4.2 Branch and Tag Rules

<!-- branch 규칙의 원본이다. branch마다 도는 CI는 STP 7이 원본이다. -->

| branch | base branch | merge 대상 | 보호 규칙 |
| --- | --- | --- | --- |
| `main` | - | - | GitHub 룰셋: 삭제·force push 금지, PR 필수, 승인 0명, rebase merge만 (squash 비활성) |
| `feature/<N>-<요약>` | `main` | `main` | 머지 직후 삭제 |

- `develop`, `release`, `hotfix` 브랜치는 쓰지 않는다(ADR-002).
- tag는 release 때만 단다: `v<major>.<minor>.<patch>`(9).

- 태그 규칙:

### 4.3 Change Classes and Approval

<!-- 절차 본문을 옮겨 적지 않고 원본 section을 가리킨다. small PR은 bug fix, 문구 수정, config 값 변경 중 하나이면서 새 FR을 구현하지 않고 화면 흐름·API·DB schema를 바꾸지 않는 PR이다. 하나라도 어긋나거나 애매하면 feature PR이다. small PR은 required CI check만으로 merge하고, feature PR은 QC가 screen test와 acceptance 기준을 확인한 뒤 merge한다. QC는 CI가 돌리는 test를 다시 돌리지 않는다. -->

| 변경 종류 | 요청 경로 | 승인 | 절차 원본 |
| --- | --- | --- | --- |
| requirement·scope | ADR → SRS·SPMP 2 수정 PR | seren-wib | SPMP 9.1 |
| design | ADR | seren-wib | `docs/adr/` |
| code: small PR (bug fix, 문구, config) | 해당 없음. class를 나누지 않는다 | - | 4.1 |
| code: feature PR | issue → PR | CI 통과 뒤 seren-wib | 4.1 |
| content PR (content directory만) | 해당 없음. content가 없다 | - | 4.1 |
| baseline 뒤 문서 변경 | issue → PR | seren-wib | 4.1 |
| release 뒤 변경 | issue → PR | seren-wib | 4.1 (SMP를 만들지 않는다) |
| emergency (hotfix) | issue → PR, CI 통과 뒤 바로 머지와 배포 | seren-wib | 4.1 |

### 4.4 Cross-team Change Requests

<!-- 문서는 소유 팀만 고친다. 다른 팀은 issue(label `team:<소유 팀>`)에 대상 파일, 관련 requirement ID, 이유, 기한을 적어 요청한다. 표의 두 경우만 다른 팀이 자기 PR 안에서 고칠 수 있고, 그 커밋은 따로 나누며 소유 팀의 리뷰를 받아야 머지한다. 1인 project(SPMP 5.1 역할 배정 표의 담당 값이 하나)면 다른 담당에게 요청할 일이 없으니 "해당 없음. 담당이 하나다". -->

1. 

| 경우 | 허용되는 수정 | 조건 |
| --- | --- | --- |
| 테스트 행 추가 | STP 2~6 |  |
| SDD와 코드 불일치 수정 | SDD 4·5 |  |

### 4.5 Required Reviews

이 project의 필수 reviewer는 실제로 seren-wib 한 명이다. 아래 표의 팀이 전부 seren-wib 또는 DEV이므로(SPMP 5.1), 모든 행의 review는 머지 전 seren-wib의 PR 확인 하나로 합쳐진다.

<!-- merge나 판정 전에 반드시 받아야 하는 review의 유일한 원본이다. SPMP 5.1 RACI의 C 칸은 이 표와 같고, 어긋나면 이 표를 기준으로 RACI를 고친다. review는 PR comment `[<팀> review] <approve 또는 findings>`로 남긴다. 열지 않은 팀의 review는 SPMP 5.1 역할 배정 표에서 그 팀을 겸하는 역할이 한다. QA는 PR review를 하지 않고, gate 때 단계 문서 전체의 consistency review를 하고 audit 때 이 comment가 있는지 본다(SQAP 5.2.1). reviewer가 그 RACI 행의 A면 RACI에는 A로 남는다. "없음"은 필수 review가 없다는 뜻이다. 작성자와 담당 값이 같은 reviewer의 review는 필수 review로 치지 않고, 담당이 다른 사람에게 넘긴다. 다른 담당이 없는 1인 project만 `[<팀> review] 자기 리뷰`로 남기고, gate의 consistency review(문서를 쓰지 않은 사람)가 그 PR들을 다시 본다. -->

| 바뀌는 것 (경로·활동) | RACI 행 | 필수 reviewer (조건) |
| --- | --- | --- |
| `docs/specs/spmp/` (2 제외) | SPMP (2 제외), risk register | PO, ARCH |
| `docs/specs/spmp/2-scope.md` | SPMP 2 Scope | 개발자, PM, REQ, QC |
| `docs/specs/sqap/` | SQAP | PM, QC, CM |
| `docs/specs/scmp/`, `.github/workflows/` | SCMP | PM; QC (required check가 바뀔 때); PLAT (deploy workflow가 바뀔 때. workflow는 CM, 그것이 부르는 IaC·container 설정은 PLAT 소유) |
| `docs/specs/srs/` | SRS | PO, ARCH, QC |
| SRS priority 값 | SRS priority 값 | 개발자, PM |
| `docs/specs/sdd/` (6·7·9·10·11 제외), `spikes/` | SDD | QC; 그 part를 구현하는 팀 (FE, BE, MOB, DATA, PLAT 중) |
| `docs/specs/sdd/6-data-model.md` | SDD 6 Data Model | ARCH, BE |
| `docs/specs/sdd/7-screens.md`, `docs/images/wireframe-SCR-*`, `docs/images/screen-navigation*` | SDD 7 Screen Design, wireframe | ARCH, FE, MOB |
| `docs/specs/sdd/9-security.md` | SDD 9 Security and Privacy | ARCH (Security 담당이 QA도 겸해 ARCH가 쓰면 SEC) |
| `docs/specs/sdd/10-environment.md`, `docs/specs/sdd/11-deployment.md` | SDD 10·11 | ARCH, CM, OPS |
| `docs/specs/stp/` (8·10 제외) | STP, test case 설계 | REQ (verification 열과 맞는지), ARCH |
| `docs/specs/stp/8-rehearsal.md`, `docs/specs/stp/10-completion.md` | test 실행, completion report | 없음 |
| `docs/specs/sip/` (1 제외) | SIP (1 제외) | PLAT, QC, OPS |
| `docs/specs/sip/1-environments.md` | SIP 1 Environments | ARCH, CM, OPS |
| `docs/specs/smp/` | SMP | CM |
| `README.md`, `CONTRIBUTING.md`, repo 작업 규칙 file | repo 문서 | PM |
| design system, design-tool 산출물 | design system | ARCH, FE, MOB |
| feature PR (web frontend, server·API, mobile app code와 test) | code 세 행, feature PR test·merge | QC (test 뒤 merge); SEC (authentication, secret, 개인정보를 건드릴 때) |
| small PR (4.3) | small PR merge | 없음 (required CI check만) |
| DB schema, migration | DB schema, migration, data quality | ARCH (A), BE |
| IaC, container, cluster 설정 | IaC, container, cluster, environment | ARCH (A), SEC |
| content directory | content, content PR merge | PO (`[PO review]`) |
| `docs/adr/ADR-*.md` | 결정 기록 ADR 작성 | 그 결정 영역 경로 행의 reviewer |
| baseline을 바꾸는 ADR | baseline을 바꾸는 ADR 승인 (CCB) | CCB 구성원 (2.1) |
| `docs/adr/README.md`, `docs/specs/README.md` | ADR index | 없음 |
| traceability matrix | traceability matrix | 없음 (생성물, CI `--check`) |
| acceptance 판정 | acceptance 판정 | 개발자 |
| stage gate 판정 | stage gate 판정 | PO, QC (test gate의 acceptance), SEC (2 Design·4 Deployment gate의 security review) |
| waiver·deviation 승인 | waiver·deviation 승인 | SEC (security 규칙의 waiver일 때) |
| requirement·scope 변경 | requirement·scope 변경 (SPMP 9.1) | 개발자, ARCH, QC |
| release·deploy | release·deploy | PLAT, SEC (release 전 security review), QC (installation test), OPS (인수) |
| release 뒤 change request | release 뒤 change request (SMP 2) | PO, PM |
| security review 결과, consistency review, process audit, non-conformance, baseline·tag, incident 대응, 회고 | 같은 이름의 행 | 없음 (결과는 I로 통보, finding은 대상 팀에 issue) |
