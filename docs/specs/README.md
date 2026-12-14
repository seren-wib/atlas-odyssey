# atlas-odyssey Documentation Guide (README)

Google Docs sync는 설정하지 않았다. 원본은 이 레포의 markdown이다. 문서 범위는 SPMP, SRS, SQAP, SCMP 최소 섹션이고 SDD·STP·SIP·SMP는 만들지 않는다(ADR-001).

## Reading Path

읽는 사람은 이 파일부터 읽고, 필요한 파일만 연다.

0. 표준 문서 이름(SQAP, SCMP, SVVP, risk management plan 등)으로 찾을 때는 SPMP 7.2 Information Item Map을 본다.
1. 이 file의 Document List와 Where to Find Answers에서 문서를 고른다.
2. 그 문서 폴더의 `README.md` 파일 표에서 파일을 고른다.
3. 파일이 sub-folder에 있으면 그 sub-folder의 `README.md` 파일 표에서 한 번 더 고른다.
4. 필요한 파일만 연다. ID는 traceability matrix(SRS 5.2)에서 연결을 찾고 `grep -rn "<ID>" docs/specs`로 본문을 찾는다.
5. `docs/images/`의 그림은 열지 않는다. `![…](…drawio.svg)` 줄이면 충분하다.
6. 결정 기록(ADR)은 단계 문서 밖 [docs/adr/](../adr/README.md)에 있다. index의 결정 영역 열로 문서·section별 ADR을 찾는다.

## Team Reading Path

역할을 맡은 사람은 이 파일과 SPMP 5.1을 읽은 뒤 아래 순서로 읽는다. 팀별 소유는 SPMP 5.1의 두 소유 표가 원본이다. 소유하지 않은 문서는 고치지 않고 이슈로 요청한다(SCMP 4.4).

<!-- 열지 않은 팀의 행도 지우지 않는다. 그 팀의 소유물을 겸하는 역할은 SPMP 5.1 역할 배정 표에 있다. -->

| 팀 | 먼저 읽는 것 (순서대로) | 요청을 받는 라벨 |
| --- | --- | --- |
| PO | SPMP 1·2·7, SRS 3·4 (priority 열), STP 9, SQAP 5.1.3 | `team:po` |
| PM | SPMP 전체, SRS README, SQAP 5.2.1 | `team:pm` |
| Requirements | SPMP 1·2, SRS 전체, STP 1, SCMP 4 | `team:req` |
| CONTENT | CONTRIBUTING.md, SPMP 2, SRS 3 (content requirement), SDD 7 (design guide, UI message), SCMP 4.3, 팀의 글쓰기 규칙 | `team:content` |
| Architect | SPMP 2·5.2, SRS 3·4·6, SDD 전체, STP 1, SCMP 4 | `team:arch` |
| UX·Design | SRS 1.6·3(화면 requirement)·6.1, SDD 1·7, STP 1.10, SCMP 4 | `team:ux` |
| FE | CONTRIBUTING.md, SDD 2·7·8과 맡은 part의 4·5, 맡은 FR의 SRS 3 행, STP 1과 맡은 FR의 2~4 행, SCMP 4 | `team:fe` |
| BE | CONTRIBUTING.md, SDD 2·6·8·9와 맡은 part의 4·5, 맡은 FR의 SRS 3 행, STP 1과 맡은 FR의 2~4 행, SCMP 4 | `team:be` |
| Mobile | CONTRIBUTING.md, SDD 2·7·8과 맡은 part의 4·5, 맡은 FR의 SRS 3 행, STP 1과 맡은 FR의 2~4 행, SCMP 4·9 | `team:mob` |
| Data | SRS 2·2.1, SDD 1·4·6, SIP 8, SMP 7, SCMP 4 | `team:data` |
| Platform·Infra | SRS 4, SDD 1·9·10·11, SIP 전체, STP 1.6·7, SCMP 4·9 | `team:plat` |
| Security | SRS 4(security·privacy NFR), SDD 1·8·9·10, STP 1.4, SQAP 5.1.2·6.3, SMP 4 | `team:sec` |
| QA | SQAP 전체, SPMP 5.1·9, SCMP 3.3·4, STP 1.5·11 | `team:qa` |
| QC·Test | SRS 3·4·5, SDD 4·7, STP 전체, SQAP 5.1, SCMP 4.1·4.3, SIP 4 | `team:qc` |
| CM·Release | SCMP 전체, SPMP 3.1·7, SDD 10·11, STP 7, SIP 전체 | `team:cm` |
| Operations·Maintenance | SMP 전체, SIP 전체, SDD 1·10·11, SRS 4, SCMP 9 | `team:ops` |

## Document Structure: Rationale and Sources

### Sources

| 문서 | 따르는 표준 |
| --- | --- |
| SPMP | ISO/IEC/IEEE 16326:2019 |
| SQAP | IEEE 730-2014 |
| SCMP | IEEE 828-2012 |
| SRS | ISO/IEC/IEEE 29148:2018 |

### Rationale

- **최소 문서 세트**: 1인 대회 출품이라 계획 문서 셋과 SRS만 둔다(ADR-001).

## Document List

| 문서 | folder | 소유 팀 | Google Docs | ID 범위 |
| --- | --- | --- | --- | --- |
| SPMP | [spmp/](spmp/README.md) | PM (2는 PO) | 없음 | |
| SQAP | [sqap/](sqap/README.md) | QA | 없음 | W-n, NC-n |
| SCMP | [scmp/](scmp/README.md) | CM | 없음 | |
| SRS | [srs/](srs/README.md) | REQ | 없음 | DR-1~5, FR-1~19, NFR-1~8, UC-1~5 |

## Where to Find Answers

| 질문 | 문서 | 그림 | code |
| --- | --- | --- | --- |
| 무엇을 만드나 | SPMP 2, SRS 3 | 없음 | `src/`, `worker/` |
| 왜 이렇게 정했나 | `docs/adr/` | 없음 | - |
| 어떻게 머지·배포하나 | SCMP 4, 9 | 없음 | `.github/workflows/ci.yml`, `npm run deploy` |
| 규칙을 어긴 기록 | SQAP 7.5 | 없음 | - |

## Commonly Confused Terms

| 말 | 구분 | 보여줄 것 |
| --- | --- | --- |
| 근거 / 제안 | 근거는 저장된 evidence 행, 제안은 저장 전 AI 후보 | SRS FR-12, FR-14 |
| 직업 / section / 항목 | 가지(leaf) / 가지 위 node / section 안 학습 단위 | SRS 1.3 |
