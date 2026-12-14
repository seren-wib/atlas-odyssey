## 9. Assessment, Control and Supporting Processes

### 9.1 Requirements and Scope Change Control

1. 범위나 requirement를 바꾸는 결정은 ADR로 먼저 남긴다(`docs/adr/`).
2. 같은 PR에서 SPMP 2와 SRS의 해당 행을 고친다. 지운 requirement는 번호를 남기고 "(삭제, 날짜, 이유)"를 붙인다.
3. seren-wib가 PR을 머지하면 확정이다.

### 9.2 Schedule and Budget Control

| 대상 | 추적 방법 | 확인 주기 | 허용 범위를 넘으면 |
| --- | --- | --- | --- |
| 일정 | 대회 마감(2026-12-14 23:59)과 PR 머지 날짜 | 작업 단위마다 | 기능을 줄이고 제출물(보고서, 영상)을 먼저 끝낸다 |
| 비용 | Cloudflare 대시보드, Anthropic Console 사용량 | 측정하지 않았다 | 무료 한도를 넘으면 seren-wib가 정한다 |

### 9.3 Measurement

| metric | 출처 | 주기 | 목표 |
| --- | --- | --- | --- |
| test 통과 수 | `vitest run`, GitHub Actions | PR마다 | 전부 통과 (2026-12-14: 45/45) |
| AI 응답 시간 | 배포본 curl | 기능 추가 때 | 10 s 이하 (NFR-1) |
| 지도 열기 시간 | browser 측정 | 성능 변경 때 | 200 ms 이하 (NFR-2) |

### 9.4 Quality Assurance, Reviews and Audits

SQAP 참조.

### 9.5 Configuration Management

SCMP 참조.

### 9.6 Closeout

| 차수 | 잘 된 것 | 바꿀 것 | 반영할 문서·section |
| --- | --- | --- | --- |
| 대회 출품 (차수 없음) | 결정을 ADR로 남기고 TDD로 구현해 하루에 PR 4개를 CI 통과로 머지했다 | SRS를 구현 전에 쓰지 않았다. 다음엔 SRS 확정 뒤 구현을 시작한다 | SQAP 5.2.1 gate, SQAP 7.5 NC-1 |

- ☐ 최종 발표(2026-12-18) 뒤 `v1.0.0` tag와 회고를 마친다.
