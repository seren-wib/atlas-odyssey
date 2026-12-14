## 5. Organization and Risk Management

### 5.1 Organization

organization chart 그림은 그리지 않았다. 담당 값은 `seren-wib`와 Claude slot `DEV` 둘이다.

<!-- 역할(팀)마다 한 행. 역할 이름은 project 규모와 상관없이 그대로 쓴다. 이 section의 역할 배정 표, 두 소유 표, RACI가 이 project의 조직 원본이고, 다른 문서는 옮겨 적지 않고 여기를 가리킨다. 담당은 사람이면 GitHub ID(예: `seren-wib`)이고, AI agent가 맡은 역할이면 그 agent 자리의 고정 이름(slot 이름, 예: `PRODUCT`, `DEV`, `QA`)이다. 실명, 실행할 때마다 바뀌는 session ID, model 이름은 쓰지 않는다. 담당 값이 다르면 다른 담당자로 본다(같은 tool이나 같은 model이 돌려도). 담당 값이 하나뿐인 project가 1인 project다. 개발자는 이 project의 의사결정자(stage gate OK, waiver 승인, merge 권한, CCB 의장)다. 팀 project면 팀장, 외주면 계약 산출물에 걸리는 결정은 의뢰인이고 process만 걸리는 결정은 개발자 행의 담당이 한다. 한 사람이 여러 역할을 겸할 수 있고, 겸직 칸에 같이 맡는 역할을 적는다. QA와 Security는 자기가 판정하는 것을 만드는 사람(Product group(PO, PM, REQ, CONTENT)이나 구현·delivery 역할)이 겸하지 않는다. QA, QC·Test, Security를 한 담당이 겸하면 SDD 9는 Architect가 쓰고 Security는 review만 한다(QA 담당이 product 문서를 쓰지 않도록). 이때 문서별 소유, RACI, SCMP 3.2·4.5의 SDD 9 행은 Architect와 Security를 바꿔 적는다. Red Team은 선택 역할이라 두지 않으면 "해당 없음. <이유>"이고, file과 승인 권한이 없어 RACI 열이 없다. 여는 기준: CONTENT는 project 자체 content(blog post, glossary 등), UX·Design은 화면, FE·BE·Mobile은 SDD component 목록의 그 component, Data는 DB, Platform·Infra는 직접 관리하는 environment, Security는 login·payment·개인정보, Operations·Maintenance는 release 뒤 운영이 있을 때. 열지 않는 역할은 지우지 말고 담당 칸에 "해당 없음. <이유>"를 쓰고 겸직 칸에 그 소유물을 맡는 역할을 적는다. 0 Plan에서는 SPMP 1 유형으로 잠정 작성하고 2 Design gate에서 SDD 4와 대조해 확정한다. -->

| 역할 | 담당 | 겸직 |
| --- | --- | --- |
| 개발자 | seren-wib | PO, 결정 위임 (ADR에 `(Opus 5.5 결정, seren-wib 위임)`으로 표시) |
| PO | seren-wib | 개발자 |
| PM | DEV | Requirements, Architect, UX·Design, FE, BE, Data, Platform·Infra, QC·Test, CM·Release |
| Requirements | DEV | PM 행 참고 |
| CONTENT | 해당 없음. project 자체 content(blog, glossary)가 없다 | - |
| Architect | DEV | PM 행 참고 |
| UX·Design | DEV | PM 행 참고 |
| FE | DEV | PM 행 참고 |
| BE | DEV | PM 행 참고 |
| Mobile | 해당 없음. mobile app이 없다 | - |
| Data | DEV | PM 행 참고 |
| Platform·Infra | DEV | PM 행 참고. Worker secret 등록과 `wrangler login`은 seren-wib가 한다 |
| QC·Test | DEV | PM 행 참고 |
| CM·Release | DEV | PM 행 참고 |
| Operations·Maintenance | 해당 없음. 대회 뒤 운영 계획이 없다 | - |
| QA | 해당 없음. 독립 QA 담당이 없다. gate 판정은 seren-wib가 하고 SQAP 4.1에 독립성 한계를 적는다 | - |
| Security | 해당 없음. login, 결제, 개인정보가 없다. API key 관리는 Platform·Infra가 맡는다(NFR-3) | Platform·Infra |
| Red Team (선택) | 해당 없음. 두지 않았다 | - |

문서별 소유:

<!-- 문서와 section마다 만드는 팀. 문서 README의 소유 줄과 SCMP 3.2의 issue label은 이 표를 따른다. 열지 않은 팀의 소유물은 역할 배정 표에서 그 팀을 겸하는 역할이 맡는다. 소유하지 않은 문서는 고치지 않고 issue로 요청한다(SCMP 4.4). -->

| 문서 | 표준 | 만드는 팀 (document owner) | section별 소유 | 읽기만 하는 주요 팀 |
| --- | --- | --- | --- | --- |
| SPMP | ISO/IEC/IEEE 16326:2019 | PM | 2 → PO | 모든 팀 (5.1 역할 배정·소유·RACI), QA (gate·audit) |
| SQAP | IEEE 730-2014 | QA | 없음 | 개발자, PM, QC, CM |
| SCMP | IEEE 828-2012 | CM | 없음 | 구현 팀 (FE, BE, MOB, DATA, PLAT), QC, QA |
| SRS | ISO/IEC/IEEE 29148:2018 | REQ | 없음 (priority 값은 PO가 정하고 REQ가 적는다. SRS 5.2 traceability matrix는 생성물이라 소유 밖) | PO, ARCH, UX, DATA, SEC, QC, CONTENT |
| SDD | IEEE 1016-2009 | ARCH | 6 → DATA, 7 → UX, 9 → SEC (SEC 담당이 QA도 겸하면 9는 ARCH가 쓰고 SEC는 review), 10·11 → PLAT | FE, BE, MOB, QC, CM, OPS |
| STP | ISO/IEC/IEEE 29119-3:2021 (V&V: IEEE 1012, edition not pinned) | QC | 없음 (2~6 test 행은 구현 팀이 자기 PR에서 추가 가능, SCMP 4.4) | REQ, ARCH, 구현 팀, QA |
| SIP | MIL-STD-498 SIP DID | CM | 1 → PLAT | OPS, QC |
| SMP | ISO/IEC/IEEE 14764:2022 | OPS | 없음 | CM, PLAT, DATA, SEC |
| `docs/specs/README.md` (home index) | - | PM | 없음 | 모든 팀 |
| 레포 문서 (README, CONTRIBUTING, 레포 작업 규칙 파일) | - | CM | 없음 | 모든 팀 |
| `docs/adr/` (결정 기록) | IEEE 1016-2009 design rationale | PM (index `README.md`) | ADR file → 그 결정 영역(문서 section)을 소유한 팀. baseline을 바꾸는 ADR은 CCB 승인 (SCMP 2.1) | 모든 팀 |

팀별 산출물:

<!-- 맡는 section의 `-`는 그 팀이 문서 전체를 맡는다는 뜻이다. Red Team은 선택 역할로 개발자에게 보고하고 file을 소유하지 않는다. CCB는 팀이 아니라 board라 행이 없다(SCMP 2.1). 팀별 code directory는 SDD 2와 SCMP 3.2에 적는다. -->

| 팀 | code | 만드는 문서 | 맡는 section | 코드·기타 산출물 | 하지 않는 일 |
| --- | --- | --- | --- | --- | --- |
| 개발자 | - | 없음 | 없음 | stage gate OK, 머지 권한과 그 위임 범위 (SCMP 2.1) | 다른 팀 소유 문서 직접 수정 |
| PO (Product Owner) | PO | 없음 | SPMP 2 (2.3 포함) | backlog 우선순위 (issue 순서), SRS priority 결정, acceptance 판정 (`[PO acceptance]` issue comment, QC가 STP 9에 옮김) | 일정·비용 관리 (PM), requirement 문장 작성 (REQ), design 결정 |
| PM (Project Manager) | PM | SPMP (2 제외), `docs/specs/README.md`, `docs/adr/README.md` (ADR index) | SPMP 1, 3~9 | 작업 분배 (issue assignee) | 범위·우선순위·acceptance 결정 (PO), QA·Security 판정 뒤집기, waiver 승인 |
| Requirements | REQ | SRS | - | - | design 결정, priority 결정 (PO) |
| CONTENT | CONTENT | 없음 | 없음 | 프로젝트의 content directory (블로그면 post, glossary, image). 글쓰기 규칙은 팀의 작성 규칙이 원본 | product code, 문서 작성, requirement 추가 |
| Architect | ARCH | SDD | SDD 1~5, 8, 12 | `spikes/` | requirement 추가, 다른 팀 소유 section 직접 수정 |
| UX·Design | UX | 없음 | SDD 7 | `docs/images/wireframe-SCR-*`, `docs/images/screen-navigation*`, design system, design-tool 산출물 | product code, requirement 추가 |
| FE | FE | 없음 | 없음 | web frontend 코드와 그 테스트 code | SDD·SRS 직접 수정 (SCMP 4.4 예외 제외), 다른 팀 directory 수정 |
| BE | BE | 없음 | 없음 | server·API code와 그 test code | 위와 같음, DB schema·migration 수정 |
| Mobile | MOB | 없음 | 없음 | mobile app code와 그 test code | 위와 같음 |
| Data | DATA | 없음 | SDD 6 | DB schema, migration, seed, data quality 검사 | application logic |
| Platform·Infra | PLAT | 없음 | SDD 10·11, SIP 1 | IaC, container, cluster 설정 | branch·tag·release (CM), monitoring·incident (OPS), product code |
| QC·Test | QC | STP | - | `tools/`, feature PR test·merge 기록 | 결함 수정, CI가 돌리는 test 재실행 |
| CM·Release | CM | SCMP, SIP | SIP 2~10 | `.github/workflows/`, README, CONTRIBUTING, repo 작업 규칙 file, baseline tag | environment 구성 (PLAT), product code |
| Operations·Maintenance | OPS | SMP | - | 운영 중 incident 기록 | 새 기능 구현, environment 구성 (PLAT) |
| QA | QA | SQAP | - | gate report, audit report, non-conformance·waiver log | code·product 문서 작성, test 설계, PR 단위 review |
| Security | SEC | 없음 | SDD 9 (threat model 포함. SEC 담당이 QA도 겸하면 ARCH가 쓰고 SEC는 review만) | security review 결과 | product code·IaC 작성, test 실행 (QC) |
| Red Team | - | 없음 | 없음 | 없음 (반론만, decision record에 남음) | 파일 소유, 코드 작성 |

<!-- RACI: 문서와 활동마다 한 행. A는 행마다 하나다. 외주면 개발자 열의 A는 의뢰인이다. 1인 project(역할 배정 표의 담당 값이 하나)도 표를 지우지 말고 역할 배정 표에 한 담당이 전부 겸한다고 적는다. 열지 않은 팀의 열도 지우지 않는다. 범례: R = 작성·수행, A = 승인(행마다 하나), AR = 같은 팀이 수행하고 승인, C = merge나 판정 전에 review 필수, I = 결과 통보. C 칸은 SCMP 4.5 Required Reviews의 필수 reviewer와 같게 적는다(조건이 붙은 reviewer도 C). 그 reviewer가 그 행의 R이나 A면 R·A로 남는다. SDD 9 행은 Security 담당이 QA도 겸하면 R을 ARCH, C를 SEC로 바꿔 적는다. 둘이 어긋나면 SCMP 4.5를 기준으로 고친다. -->

| 문서·활동 | 개발자 | PO | PM | REQ | ARCH | UX | FE | BE | MOB | DATA | PLAT | SEC | QA | QC | CM | OPS | CONTENT |
| --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- | --- |
| SPMP (2 제외) | A | C | R | I | C | I | I | I | I | I | I | I | I | I | I | I | I |
| SPMP 2 Scope (2.3 Product Acceptance 포함) | C | AR | C | C | I | I | I | I | I | I | I | I | I | C | I | I | I |
| SQAP | A | I | C | I | I | I | I | I | I | I | I | I | R | C | C | I | I |
| SCMP | A | I | C | I | I | I | I | I | I | I | C | I | I | C | R | I | I |
| SRS | A | C | I | R | C | I | I | I | I | I | I | I | I | C | I | I | I |
| SRS priority 값 (Must·Should·Could) | C | A | C | R | I | I | I | I | I | I | I | I | I | I | I | I | I |
| SDD (아래 네 행의 file 제외, spikes 포함) | A | I | I | I | R | I | C | C | C | C | C | I | I | C | I | I | I |
| SDD 6 Data Model | A | I | I | I | C | I | I | C | I | R | I | I | I | I | I | I | I |
| SDD 7 Screen Design, wireframe | A | I | I | I | C | R | C | I | C | I | I | I | I | I | I | I | I |
| SDD 9 Security and Privacy | A | I | I | I | C | I | I | I | I | I | I | R | I | I | I | I | I |
| SDD 10·11 Environment, Deployment | A | I | I | I | C | I | I | I | I | I | R | I | I | I | C | C | I |
| STP (2~6 test 행 제외) | A | I | I | C | C | I | I | I | I | I | I | I | I | R | I | I | I |
| SIP (1 제외) | A | I | I | I | I | I | I | I | I | I | C | I | I | C | R | C | I |
| SIP 1 Environments | A | I | I | I | C | I | I | I | I | I | R | I | I | I | C | C | I |
| SMP | A | I | I | I | I | I | I | I | I | I | I | I | I | I | C | R | I |
| repo 문서 (README, CONTRIBUTING, repo 작업 규칙 file) | A | I | C | I | I | I | I | I | I | I | I | I | I | I | R | I | I |
| web frontend code, test code | I | I | I | I | A | I | R | I | I | I | I | C | I | C | I | I | I |
| server·API code, test code | I | I | I | I | A | I | I | R | I | I | I | C | I | C | I | I | I |
| mobile app code, test code | I | I | I | I | A | I | I | I | R | I | I | C | I | C | I | I | I |
| design system, design-tool 산출물 | I | I | I | I | C | AR | C | I | C | I | I | I | I | I | I | I | I |
| DB schema, migration, data quality | I | I | I | I | A | I | I | C | I | R | I | I | I | I | I | I | I |
| IaC, container, cluster, environment | I | I | I | I | A | I | I | I | I | I | R | C | I | I | I | I | I |
| security review (design, PR, release 전) | I | I | I | I | I | I | I | I | I | I | I | AR | I | I | I | I | I |
| test case 설계 (STP 2~6 행) | I | I | I | C | C | I | I | I | I | I | I | I | I | AR | I | I | I |
| feature PR test·merge (label `team:qc`) | A | I | I | I | I | I | I | I | I | I | I | C | I | R | I | I | I |
| small PR merge (required CI check만, SCMP 4.3) | A | I | I | I | I | I | R | R | R | R | R | I | I | I | I | I | I |
| content (post, glossary, image) | I | A | I | I | I | I | I | I | I | I | I | I | I | I | I | I | R |
| content PR merge (`Class: content`) | A | C | I | I | I | I | I | I | I | I | I | I | I | I | I | I | R |
| test 실행, completion report (STP 8, 10) | A | I | I | I | I | I | I | I | I | I | I | I | I | R | I | I | I |
| acceptance 판정 (STP 9, SPMP 2.3 기준) | C | A | I | I | I | I | I | I | I | I | I | I | I | R | I | I | I |
| 결정 기록 ADR 작성 (`docs/adr/`, R은 그 결정 영역을 소유한 팀 하나) | A | R | R | R | R | R | I | I | I | R | R | R | R | R | R | R | R |
| ADR index (`docs/adr/README.md`) | I | I | AR | I | I | I | I | I | I | I | I | I | I | I | I | I | I |
| baseline을 바꾸는 ADR 승인 (CCB, SCMP 2.1) | A | C | C | I | C | I | I | I | I | I | I | I | C | I | I | I | I |
| traceability matrix (`trace.mjs`) | I | I | I | I | I | I | I | I | I | I | I | I | I | AR | I | I | I |
| consistency review (단계 문서, gate 때) | I | I | I | I | I | I | I | I | I | I | I | I | AR | I | I | I | I |
| process audit | I | I | I | I | I | I | I | I | I | I | I | I | AR | I | I | I | I |
| stage gate 판정 | A | C | I | I | I | I | I | I | I | I | I | C | R | C | I | I | I |
| waiver·deviation 승인 | A | I | I | I | I | I | I | I | I | I | I | C | R | I | I | I | I |
| non-conformance 등록·추적·종결 | I | I | I | I | I | I | I | I | I | I | I | I | AR | I | I | I | I |
| risk register (SPMP 5.2) | I | C | AR | I | C | I | I | I | I | I | I | I | I | I | I | I | I |
| requirement·scope 변경 (SPMP 9.1) | C | A | R | R | C | I | I | I | I | I | I | I | I | C | I | I | I |
| baseline·tag | I | I | I | I | I | I | I | I | I | I | I | I | I | I | AR | I | I |
| release·deploy | A | I | I | I | I | I | I | I | I | I | C | C | I | C | R | C | I |
| incident 대응 | I | I | I | I | I | I | I | I | I | I | I | I | I | I | I | AR | I |
| release 뒤 change request (SMP 2) | A | C | C | I | I | I | I | I | I | I | I | I | I | I | I | R | I |
| 회고 (SPMP 9.6) | I | I | AR | I | I | I | I | I | I | I | I | I | I | I | I | I | I |

- non-conformance의 시정 조치는 위반한 팀이 수행한다. QA는 등록하고 확인한 뒤 종결한다.
- waiver·deviation의 R은 평가와 기록이다. 요청 팀, PM, QA는 승인하지 못한다. 1인 프로젝트는 개발자가 승인하고 SQAP 7.4에 `자기 승인`으로 적으며, 다음 gate에서 문서를 쓰지 않은 사람이 그 waiver를 다시 본다. security 규칙의 waiver는 SEC의 의견(C)이 있어야 승인한다.
- 열지 않은 팀의 열은 지우지 않는다. 그 팀의 R·A는 SPMP 5.1 역할 배정 표에 적힌 겸하는 역할이 맡는다.
- PR 머지의 A는 개발자(팀 프로젝트면 팀장)다. 개발자가 맡긴 범위 안에서 QC(feature PR), 구현 팀(small PR), CONTENT(content PR, PO 리뷰 뒤)가 대신 승인하고, 맡긴 범위는 SCMP 2.1 승인 권한 칸에 적는다. QA는 PR마다 관여하지 않는다.
- 범위, 범위 변경, SRS priority, acceptance의 A는 PO다. 개발자(외주면 의뢰인)는 그 행에서 C이고 stage gate OK는 그대로 개발자가 한다.
- 결정 기록 ADR 작성 행의 C는 결정 영역마다 달라서 칸에 적지 않는다. SCMP 4.5에서 그 결정 영역 경로 행의 reviewer가 C다.
- QA는 SQAP, consistency review, process audit, stage gate, waiver, non-conformance, CCB 행과 QA 소유 결정 영역의 ADR 작성 행에만 I가 아닌 칸이 있다. PR review는 하지 않는다.

### 5.2 Risks

| 위험 | 영향 | 대응 | 담당 팀 |
| --- | --- | --- | --- |
| 마감 2일 전까지 stack과 배포 방식이 정해지지 않음 | 구현 시간 부족 | 결정마다 Claude가 비교와 초안을 내고 seren-wib가 바로 정해 ADR-005~008을 이틀(2026-12-13~14)에 걸쳐 확정했다 | PM |
| Claude API key 없이 개발 시작 | AI 기능을 test할 수 없음 | Claude 호출을 함수 타입으로 분리해 가짜 함수로 test하고, key가 없으면 503을 돌려준다(FR-19, NFR-8) | Architect |
| AI 판정이 같은 입력에도 매번 달라짐 | 시연 녹화 실패, 통과 기준 흔들림 | 서버가 `passed`를 강제로 고칠 수 있게 하고(FR-16), 시연은 저장 전에 멈추는 시험 녹화를 먼저 돌렸다 | QC·Test |
| 문서 없이 구현이 먼저 진행됨 | requirement와 구현의 어긋남을 확인할 기준 없음 | 구현 뒤 SRS를 코드와 test 이름으로 대조해 작성하고 non-conformance로 기록했다(SQAP 7.5 NC-1) | PM |
| 의존성 major version 변경 | dev server가 시작되지 않음 | `@cloudflare/vite-plugin`을 1.x(`^1.72.2`)로 묶어 2.x로 올라가지 않게 했다 | CM·Release |

### 5.3 Staffing and Training

| 역할 | 필요한 기술 | 부족한 것과 익히는 방법 |
| --- | --- | --- |
| seren-wib (개발자, PO) | 범위 결정, 결과 확인 | Cloudflare Workers·D1은 처음이라 ADR-006 결정 때 비교 표로 익혔다 |
| DEV (Claude) | TypeScript, React, Workers, D1, Claude API | 해당 없음 |

### 5.4 Subcontractors and External Services

| 대상 | 맡긴 것 | 관리 방법 |
| --- | --- | --- |
| Cloudflare | Workers hosting, D1 DB | seren-wib 계정. 배포는 `npm run deploy`, secret은 `wrangler secret put` |
| Anthropic | Claude API (AI 제안, AI 문답) | key는 Worker secret `ANTHROPIC_API_KEY`. seren-wib가 등록한다 |
| GitHub | 레포, issue, PR, Actions CI | seren-wib 계정, 룰셋으로 `main` 보호(SCMP 4.2) |

### 5.5 Communication and Reporting

| 대상 | 내용 | 채널 | 주기 |
| --- | --- | --- | --- |
| seren-wib | 작업 결과, 측정값, 결정 요청 | Claude Code 세션 | 작업 단위마다 |
| 기록 | 변경 내용과 이유 | GitHub issue, PR 본문, ADR | PR마다 |
| 대회 운영진 | 중간·최종 제출물 | 대회 제출 채널 | 2026-11-05, 2026-12-14 |
