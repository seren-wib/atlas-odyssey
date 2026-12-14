## 7. SQA Records

### 7.1 Analyze, Identify, Collect, File, Maintain and Dispose

<!-- 위치는 issue, PR comment, 이 문서의 7.3~7.5, STP 10, STP 1.8, SPMP 9.6처럼 실제 있는 곳을 적는다. CI log처럼 보존 기간이 정해진 곳에만 있는 수치는 사라지기 전에 STP 10으로 옮긴다. 보존 기간과 폐기 방법이 없으면 "해당 없음. <이유>"가 아니라 기간을 정해서 적는다. -->

| record | 만드는 팀 | 위치 | 보존 기간 | 폐기 방법 |
| --- | --- | --- | --- | --- |
| stage gate report | QA (seren-wib) | 이 문서 7.3 | 레포가 있는 동안 | 레포 삭제 |
| 리뷰 결과 | seren-wib | PR comment | 레포가 있는 동안 | 레포 삭제 |
| audit report | QA | 해당 없음. audit을 하지 않았다. 1년 보존으로 정한다 | 1년 | issue 닫기 |
| waiver·deviation | QA | 이 문서 7.4 | 레포가 있는 동안 | 레포 삭제 |
| non-conformance | QA | 이 문서 7.5 | 레포가 있는 동안 | 레포 삭제 |
| 테스트 결과 | QC (DEV) | GitHub Actions log, 수치는 SPMP 9.3·SRS NFR | Actions 기본 90일, 수치는 레포에 영구 | 자동 만료 |
| 결함 원인 분석 | QC | 최종 보고서 4장 표 5 | 레포가 있는 동안 | 레포 삭제 |
| 회고 | PM | SPMP 9.6 | 레포가 있는 동안 | 레포 삭제 |

### 7.2 Availability of Records

<!-- 누가 어디서 record를 볼 수 있는지. 외주면 의뢰인이 볼 수 있는 범위도 적는다. -->

| record | 열람할 수 있는 사람 | 열람 방법 |
| --- | --- | --- |
| 7.1의 모든 record | 누구나 (public 레포) | GitHub `seren-wib/atlas-odyssey` |

### 7.3 Stage Gate Log

<!-- gate마다 한 행. 조건부면 남은 조건과 기한을 결과 칸에 적는다. -->

| gate | 날짜 | 결과 (통과·조건부·차단) | report (issue) | baseline tag | 승인 |
| --- | --- | --- | --- | --- | --- |
| 0 Plan | 2026-12-14 | 조건부: SRS를 구현 전에 쓰지 않음(NC-1) | 없음 | 없음 | seren-wib |
| 1 Requirements | 2026-12-14 | 조건부: 구현 뒤 작성(NC-1). FR-1~19 전부 verification 있음 | 없음 | 없음 | seren-wib 확인 대기 |
| 3 Implementation | 2026-12-14 | 통과: PR #26, #29, #31, #33 CI 통과, test 45개 | 없음 | 없음 | seren-wib (머지) |
| 4 Deployment | 2026-12-14 | 통과: 배포본 `/` 200, `/api/families` 200 | 없음 | 없음 (v1.0.0은 발표 뒤) | seren-wib |

### 7.4 Waiver and Deviation Log

<!-- 없으면 표를 비워 두고 "없음"이라고 적는다. -->

| 번호 | 대상 규칙 (문서·section) | 요청 팀 | 이유 | 승인 (날짜) | 만료 | issue |
| --- | --- | --- | --- | --- | --- | --- |
| W-1 | SDD·STP·SIP·SMP 작성 (project-docs 전체 세트) | DEV | 1인 대회 출품이라 최소 문서만 둔다 | seren-wib 자기 승인 (2026-12-13, ADR-001) | 없음 | 없음 |

### 7.5 Non-conformance Log

<!-- 7.4와 같다. -->

| 번호 | 종류 | 위반 팀 | 내용 | severity | 시정 조치 (PR) | 종결 (날짜) | issue |
| --- | --- | --- | --- | --- | --- | --- | --- |
| NC-1 | process 위반 | DEV | SRS·SPMP를 확정하기 전에 구현을 시작했다(PR #26, #27, #29, #31, #33). SRS는 구현 뒤 2026-12-14에 코드와 test 이름으로 대조해 작성했다 | 기록만 | 이 문서 작성 PR | 2026-12-14 | 없음 |
| NC-2 | process 위반 | DEV | `main`에 커밋 4개를 브랜치 없이 쌓았다. push 전에 발견해 feature 브랜치로 옮겼다 | 기록만 | PR #31 | 2026-12-14 | 없음 |
| NC-3 | process 위반 | DEV | CLAUDE.md의 작업 보고서(`docs/reports/N-*.md`)를 PR #24, #26, #27, #29, #31, #33에 쓰지 않았다 | 다음 gate 전 | 미정 | 미종결 | 없음 |
