## 3. Work and Schedule

WBS, CPM network, Gantt chart 그림은 그리지 않았다. 일정이 이틀 안에 몰려 아래 표로 대신한다. 책임자는 전부 seren-wib(결정)와 Claude(수행)다.

| 단계 | 작업 | deliverable | 예상 effort |
| --- | --- | --- | --- |
| 0 Plan | 범위·workflow 결정, 단계 문서 template | ADR-001~004, `docs/specs/` template (PR #21, #22, #24) | 1일 (2026-12-13) |
| 0 Plan | stack 결정 | ADR-005 (2026-12-13), ADR-006~008 (2026-12-14), PR #24 | 반나절 |
| 1 Requirements | SRS 작성 | `docs/specs/srs/` | 구현 전 반나절 예정이었으나 구현 뒤 2026-12-14에 작성 (SQAP 7.5 NC-1) |
| 3 Implementation | 지도, 학습 순서, 근거 기록, AI 제안·문답. TDD(test 커밋 → feat 커밋) | PR #26, #29, #31, #33, test 45개 | 1일 (2026-12-14) |
| 4 Deployment | D1 생성, secret 등록, `npm run deploy` | 배포본, PR #27 | 1시간 이내 (seren-wib의 Cloudflare login 필요) |
| 제출 | 시연 영상, 최종 보고서 | 영상 151.5 s, 보고서 PDF 8쪽 | 반나절 (2026-12-14) |
| 5 Maintenance | 해당 없음. 대회 뒤 운영 계획이 없다 | - | - |

### 3.1 Process Model

- 단계는 0 Plan → 1 Requirements → 3 Implementation → 4 Deployment 순서로 돈다. 2 Design(SDD)은 만들지 않는다(ADR-001). 실제로는 1 Requirements 문서가 3 Implementation 뒤에 작성됐다(SQAP 7.5 NC-1).
- 구현은 TDD로 한다. 실패하는 test 커밋 → 구현 feat 커밋 → refactor 순서이고, rebase merge로 그 순서를 `main`에 남긴다(SCMP 4.2).
- 개발 방식 (pair programming 여부): seren-wib가 방향과 피드백을 주고 Claude가 코드를 쓰는 AI pair 방식이다. 사람끼리의 pair programming은 없다.
- process 성숙도 목표 (CMMI·SPICE level): 해당 없음. 1인 대회 출품이라 성숙도 평가를 받지 않는다.

### 3.2 Methods, Tools and Infrastructure

| 용도 | tool | 비고 |
| --- | --- | --- |
| issue·PR | GitHub (`gh` CLI) | issue → `feature/<N>-<요약>` 브랜치 → PR → rebase merge |
| CI | GitHub Actions `.github/workflows/ci.yml` | PR과 `main` push마다 `tsc -b`, `vitest run` |
| 문서 | 레포 `docs/specs/`, `docs/adr/` markdown | Google Docs sync는 설정하지 않았다 |
| AI agent | Claude Code (Opus 5.5) | 코드, test, 문서 작성. 결정은 seren-wib가 하거나 위임한다 |
| 배포 | wrangler (`npm run deploy`) | Cloudflare Workers, D1 |
| 시연 녹화 | Playwright | 배포본을 조작해 `.webm`으로 녹화 |
