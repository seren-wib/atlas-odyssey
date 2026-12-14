## 7. Deliverables

<!-- 단계가 끝날 때 상태를 갱신한다(merge한 FR 범위, release version, 날짜). -->

| 문서 | 위치 | 단계 | 상태 |
| --- | --- | --- | --- |
| SPMP | `docs/specs/spmp/` | 0 Plan | 작성 2026-12-14 (구현 뒤) |
| SQAP | `docs/specs/sqap/` | 0 Plan | 최소 섹션 작성 2026-12-14 |
| SCMP | `docs/specs/scmp/` | 0 Plan | 최소 섹션 작성 2026-12-14 |
| SRS | `docs/specs/srs/` | 1 Requirements | FR-1~19 작성 2026-12-14 (구현 뒤) |
| ADR | `docs/adr/` | 전 단계 | ADR-001~008 Accepted |
| 코드와 test | `src/`, `worker/`, `db/`, `test/` | 3 Implementation | PR #26, #27, #29, #31, #33 머지, test 45개 통과 |
| 배포본 | Cloudflare Workers | 4 Deployment | 2026-12-14 배포 |
| 최종 보고서, 시연 영상 | `docs/final-report/`, 영상은 레포 밖 | 제출 | 2026-12-14 작성, 제출은 seren-wib |

### 7.1 Product Delivery

<!-- 최종 product를 어떤 형태로 누구에게 넘기는지(production URL, release tag, package, 의뢰인 계정 이전). -->

- production URL `https://atlas-odyssey.smeteor0213.workers.dev`
- 대회 운영진에게 보고서 PDF와 시연 영상을 제출한다.
- 최종 발표(2026-12-18) 버전이 들어간 `main` 커밋에 `v1.0.0` tag를 단다(SCMP 9). 아직 달지 않았다.

### 7.2 Information Item Map

<!-- 표준이 말하는 information item이 어느 문서 어느 section에 있는지(ISO/IEC/IEEE 15289 (판 미대조) tailoring 기록). 표준 문서 이름으로 찾는 사람은 이 표에서 시작한다. 다루지 않는 item은 지우지 말고 "해당 없음 이유" 칸을 채운다. 문서 구조가 바뀌면 같은 PR에서 고친다. -->

| information item | 표준 | 문서 | section | 해당 없음 이유 |
| --- | --- | --- | --- | --- |
| project management plan | ISO/IEC/IEEE 16326:2019 | SPMP | 전체 |  |
| quality assurance plan | IEEE 730-2014 | SQAP | 전체 |  |
| configuration management plan | IEEE 828-2012 | SCMP | 전체 |  |
| verification and validation plan | IEEE 1012 (edition not pinned) | STP | 11, 1 | STP를 만들지 않는다(ADR-001). test는 SRS verification 열과 CI |
| risk management plan | ISO/IEC/IEEE 16085 | SPMP | 5.2 (test: STP 1.9, security: SDD 9.1) |  |
| measurement plan | ISO/IEC/IEEE 15939 | SPMP | 9.3 (test: STP 1.8, 운영: SMP 8) |  |
| stakeholder requirements, concept of operations | ISO/IEC/IEEE 29148:2018 | SPMP, SRS | SPMP 1·2, SRS 1 |  |
| software requirements specification | ISO/IEC/IEEE 29148:2018 | SRS | 전체 |  |
| software design description | IEEE 1016-2009 | SDD | 전체 | SDD를 만들지 않는다(ADR-001). 설계 결정은 ADR |
| design rationale, decision record | IEEE 1016-2009 | ADR (`docs/adr/`) | 전체 (SPMP 8, SRS 7, SDD 12는 참조 줄) |  |
| test plan | ISO/IEC/IEEE 29119-3:2021 | STP | 1, 7 | STP를 만들지 않는다(ADR-001) |
| test design·case specification | ISO/IEC/IEEE 29119-3:2021 | STP | 2~6 | STP를 만들지 않는다. test 이름은 SRS 3 verification 열 |
| test procedure specification | ISO/IEC/IEEE 29119-3:2021 | STP | 1.3, 8 | STP를 만들지 않는다 |
| test status·completion report | ISO/IEC/IEEE 29119-3:2021 | STP | 9, 10 | STP를 만들지 않는다. 결과는 SQAP 7.3 |
| incident report | ISO/IEC/IEEE 29119-3:2021 | STP, SMP | STP 1.8 (운영 중: SMP 6.1) | STP·SMP를 만들지 않는다 |
| user documentation | ISO/IEC/IEEE 26514 | SIP | 9.1 | SIP를 만들지 않는다. README가 대신한다 |
| installation plan | MIL-STD-498 SIP | SIP | 전체 | SIP를 만들지 않는다. 배포 명령은 CLAUDE.md와 README |
| training plan | ISO/IEC/IEEE 16326:2019 | SPMP, SIP | SPMP 5.3, SIP 9 |  |
| release record, version description | IEEE 828-2012 | SCMP | 9 |  |
| maintenance plan | ISO/IEC/IEEE 14764:2022 | SMP | 전체 | SMP를 만들지 않는다. 대회 뒤 운영 계획 없음 |
| operating procedure | ISO/IEC/IEEE 15289 (판 미대조) | SMP | 3 | SMP를 만들지 않는다 |
| disposal plan | ISO/IEC/IEEE 14764:2022 | SMP | 11 | SMP를 만들지 않는다 |
| supplier·acquisition 관리 | ISO/IEC/IEEE 16326:2019 | SPMP, SCMP | SPMP 5.4, SCMP 8 |  |
