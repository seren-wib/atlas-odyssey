## 3. Configuration Identification

### 3.1 Configuration Items

<!-- configuration item 종류별 한 행. 해당 없는 종류는 "해당 없음. <이유>". -->

| 종류 | 대상 | 식별자 규칙 | 위치 |
| --- | --- | --- | --- |
| code | frontend, Worker API, DB schema·seed, test | git commit hash, PR 번호 | `src/`, `worker/`, `shared/`, `db/`, `test/` |
| 문서 | 단계 문서, ADR, README, CONTRIBUTING, CLAUDE.md | 파일 경로, ADR-NNN, requirement ID(FR·NFR·DR·UC) | `docs/specs/`, `docs/adr/`, 레포 최상위 |
| 그림 | 해당 없음. 아직 그림이 없다 | - | - |
| infra 설정 | Worker 설정, D1 binding, CI | 파일 경로 | `wrangler.jsonc`, `.github/workflows/ci.yml` |
| HW | 해당 없음. 서버리스다(ADR-005) | - | - |
| network | 해당 없음. Cloudflare가 관리한다 | - | - |
| 시설물 | 해당 없음 | - | - |
| 공급업체 | npm 의존성 | `package-lock.json` version | 레포 최상위 |

### 3.2 Document Ownership

문서·section·산출물별 소유 팀은 SPMP 5.1의 두 소유 표 참조. 열지 않은 팀의 소유물을 겸하는 역할은 SPMP 5.1 역할 배정 표 참조.

<!-- 이 project의 실제 경로와 issue label의 대응만 적는다. 소유 팀은 SPMP 5.1, 필수 reviewer는 4.5가 원본이다. code 행의 경로는 SDD 2 Directory Structure에 적힌 실제 directory로 채운다. label은 연 팀만 만들고, 열지 않은 팀의 경로는 SPMP 5.1 역할 배정 표에서 그 팀을 겸하는 역할의 label을 적는다. Security 담당이 QA도 겸해 ARCH가 SDD 9를 쓰면 SDD 9 행은 `team:arch`다. 1인 project도 표를 채운다(문서 README의 소유 줄과 issue 분류가 이 label을 쓴다). -->

| 경로 | issue label |
| --- | --- |
| `docs/specs/README.md` (home index) | `team:pm` |
| `docs/specs/spmp/` (2 제외) | `team:pm` |
| `docs/specs/spmp/2-scope.md` | `team:po` |
| `docs/specs/sqap/` | `team:qa` |
| `docs/specs/scmp/` | `team:cm` |
| `docs/specs/srs/` | `team:req` |
| `docs/specs/sdd/` (아래 파일 제외) | `team:arch` |
| `docs/specs/sdd/6-data-model.md` | `team:data` |
| `docs/specs/sdd/7-screens.md` | `team:ux` |
| `docs/specs/sdd/9-security.md` | `team:sec` |
| `docs/specs/sdd/10-environment.md`, `docs/specs/sdd/11-deployment.md` | `team:plat` |
| `docs/specs/stp/` | `team:qc` |
| `docs/specs/sip/` (1 제외) | `team:cm` |
| `docs/specs/sip/1-environments.md` | `team:plat` |
| `docs/specs/smp/` | `team:ops` |
| `docs/adr/README.md` (ADR index) | `team:pm` |
| `docs/adr/ADR-*.md` | 그 ADR의 결정 영역을 소유한 팀의 라벨 (index의 결정 영역 열) |
| `docs/images/wireframe-SCR-*`, `docs/images/screen-navigation*` | `team:ux` |
| `docs/images/` (그 외 그림) | 그 그림을 참조하는 section을 소유한 팀의 라벨 |
| `README.md`, `CONTRIBUTING.md`, 레포 작업 규칙 파일 | `team:cm` |
| `.github/workflows/` | `team:cm` |
| `spikes/` | `team:arch` |
| `tools/` | `team:qc` |
| web frontend code: `src/` | `team:fe` |
| server·API code: `worker/`, `shared/` | `team:be` |
| mobile app code: 해당 없음 | `team:mob` |
| DB schema·migration: `db/` | `team:data` |
| IaC·container·cluster 설정: `wrangler.jsonc` | `team:plat` |
| content: 해당 없음 | `team:content` |

### 3.3 Baselines

<!-- baseline은 stage gate를 통과한 commit이다. tag 이름 규칙을 적는다(예: `baseline-srs`, release는 `v1.0.0`). gate 결과는 SQAP 7.3. -->

| baseline | 포함하는 것 | 만드는 시점 | tag | 승인 |
| --- | --- | --- | --- | --- |
| plan | SPMP, SQAP, SCMP, ADR-001~008 | 이 문서들이 머지된 커밋 | 없음 (만들지 않았다) | seren-wib |
| requirements | SRS | SRS가 머지된 커밋 | 없음 (만들지 않았다) | seren-wib |
| design | 해당 없음. SDD를 만들지 않는다(ADR-001) | - | - | - |
| product (release) | 최종 발표 버전 코드와 문서 | 최종 발표(2026-12-18) | `v1.0.0` | seren-wib |
