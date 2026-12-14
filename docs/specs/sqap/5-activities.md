## 5. Activities, Outcomes and Tasks

<!-- 소절마다 수행하지 않으면 "해당 없음. <이유>". -->

### 5.1 Product Assurance

#### 5.1.1 Evaluate Plans for Conformance

<!-- plan이 template의 section을 다 갖췄는지, "해당 없음"에 이유가 있는지, 서로 어긋나지 않는지 확인한다. -->

| plan | 기준 | 확인 방법 | 시점 |
| --- | --- | --- | --- |
| SPMP |  |  |  |
| SCMP |  |  |  |
| STP |  |  |  |
| SIP |  |  |  |
| SMP |  |  |  |

#### 5.1.2 Evaluate Product for Conformance

<!-- 무엇을 언제 누가 review하는지 적는다. verification·validation 방법은 STP가 원본이다. PR은 QA가 review하지 않는다: feature PR은 QC가 test하고 merge하며, small PR은 required CI check만으로 merge한다(SCMP 4.1, 4.3). merge나 판정 전에 필요한 reviewer는 SCMP 4.5가 원본이다. QA는 gate 때 단계 문서를, audit 때 merge된 PR의 기록을 본다. -->

| 대상 | 리뷰 방법 | 시점 | 담당 |
| --- | --- | --- | --- |
| 단계 문서 | 작성 뒤 코드·test 이름·ADR과 대조 (ID, 수치, 링크) | 단계 끝 | DEV 작성, seren-wib 확인 |
| PR | GitHub Actions CI(`tsc -b`, `vitest run`) 통과, seren-wib가 diff 확인 뒤 rebase merge | merge 전 | seren-wib |

<!-- 쓰지 않는 종류는 지우지 말고 "해당 없음. <이유>". 리뷰는 engineer가 산출물의 오류를 찾는 일이다. process를 지켰는지 확인하는 audit은 5.2.1이다. code review 체크리스트는 data·control·I/O 관점으로 나눈다. security 리뷰는 Security 팀이 수행하고 대상과 기준은 SDD 9.1 threat model, 테스트는 STP 1.4가 원본이다. -->

| 리뷰 종류 | 대상 | 방법·체크리스트 | 시점 | 담당 |
| --- | --- | --- | --- | --- |
| walkthrough |  |  |  |  |
| FTR (formal technical review) |  |  |  |  |
| inspection |  |  |  |  |
| code review checklist (data·control·I/O) |  |  |  |  |
| security review |  |  |  |  |

coding rules는 SDD 2.2 참조.

#### 5.1.3 Evaluate Product for Acceptability

<!-- QA는 acceptance를 수행하지 않는다. 기준대로 수행됐고 근거가 남았는지만 확인한다. -->

| 확인 항목 | 원본 | QA가 확인하는 것 | 시점 |
| --- | --- | --- | --- |
| acceptance 기준 | SPMP 2.3 |  |  |
| acceptance checklist | STP 9 |  |  |
| completion criteria | STP 1.5 |  |  |

#### 5.1.4 Evaluate Product Life Cycle Support for Conformance

<!-- release 전에 운영과 사용에 필요한 것이 갖춰졌는지 확인한다. -->

| 대상 | 원본 | 확인 방법 | 시점 |
| --- | --- | --- | --- |
| user documentation | SIP 9.1 |  |  |
| 설치 절차 | SIP 3 |  |  |
| maintenance 준비 | SMP 5 |  |  |

#### 5.1.5 Measure Products

<!-- metric 정의와 수치는 STP 1.8, SMP 8, SRS 4가 원본이다. 여기에는 QA가 언제 보고 미달이면 무엇을 하는지만 적는다. -->

| metric | 원본 | QA가 확인하는 시점 | 기준 미달이면 |
| --- | --- | --- | --- |
|  |  |  |  |

### 5.2 Process Assurance

#### 5.2.1 Evaluate Life Cycle Processes for Conformance

<!-- stage gate checklist. gate마다 다음 단계로 넘어가기 전에 QA가 확인하는 것. 결과는 7.3에 한 행으로 남긴다. -->

| gate | 확인 항목 | 증거 | 통과 기준 |
| --- | --- | --- | --- |
| 0 Plan | SPMP·SQAP·SCMP 최소 섹션, 범위·stack ADR | `docs/specs/`, ADR-001~008 | 문서가 있고 seren-wib가 OK |
| 1 Requirements | SRS FR마다 verification이 있다 | `docs/specs/srs/` | Must FR 전부 verification이 있고, 구현 시작 전 seren-wib가 OK |
| 2 Design | 해당 없음. SDD를 만들지 않는다(ADR-001) | - | - |
| 3 Implementation | TDD commit 순서(test → feat), CI 통과 | PR commit 목록, Actions 결과 | 모든 PR CI 통과 |
| test | Must FR의 test가 통과 | `vitest run` 결과 | 실패 0 |
| 4 Deployment | 배포본이 응답하고 bundle이 `main`과 같다 | curl 200, bundle 이름 대조 | `/`와 `/api/families` 200 |

<!-- audit은 정한 절차를 실제로 지켰는지 확인한다. 대상은 산출물이 아니라 process다. 증거는 commit log, PR, issue처럼 다시 확인할 수 있는 것으로 적는다. PR review 행은 merge된 PR을 표본으로 골라 feature PR에 QC의 test 결과 comment가 있는지, small PR이 SCMP 4.3의 small 조건에 맞는지 본다. 수행하지 않는 행은 "해당 없음. <이유>". -->

| audit 대상 process | 규칙 원본 | 확인 방법 (증거) | 주기 | 담당 |
| --- | --- | --- | --- | --- |
| TDD commit 순서 |  |  |  |  |
| PR review |  |  |  |  |
| 문서 소유 규칙 |  |  |  |  |
| configuration management (baseline·tag) |  |  |  |  |
| decision record |  |  |  |  |
| traceability (`trace.mjs --check`) |  |  |  |  |

#### 5.2.2 Evaluate Environments for Conformance

<!-- 계획에 적힌 environment와 실제가 같은지 확인한다. -->

| environment | 원본 | 확인 방법 | 시점 |
| --- | --- | --- | --- |
| 개발 tool | SPMP 3.2 |  |  |
| test environment | STP 1.6 |  |  |
| CI | STP 7 |  |  |

#### 5.2.3 Evaluate Subcontractor Processes for Conformance

<!-- 외주로 맡긴 일이 없으면 "해당 없음. <이유>". -->

| 대상 | 원본 (SPMP 5.4) | 확인 방법 | 시점 |
| --- | --- | --- | --- |
|  |  |  |  |

#### 5.2.4 Measure Processes

<!-- process metric은 SPMP 9.3이 원본이다. 같은 원인 단계의 결함이 반복되면 5.1.2 review 방법을 바꾼다. -->

| metric | 원본 | QA가 확인하는 시점 | 기준 미달이면 |
| --- | --- | --- | --- |
|  |  |  |  |

결함 원인 분석은 STP 1.8 참조.
회고는 SPMP 9.6 참조.

#### 5.2.5 Assess Staff Skill and Knowledge

<!-- 역할을 맡은 사람이 그 역할에 필요한 기술을 갖췄는지, 먼저 읽을 문서(docs/specs/README.md Team Reading Path)를 읽었는지 확인한다. -->

| 팀 | 필요한 것 | 원본 (SPMP 5.3) | 확인 방법 |
| --- | --- | --- | --- |
|  |  |  |  |
