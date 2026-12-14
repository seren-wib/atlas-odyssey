## ADR-006 서버리스 platform을 Cloudflare Workers + D1로 결정

- Status: Accepted, 2026-12-14 (Opus 5.5 결정, seren-wib 위임)

### Context

ADR-005에서 배포를 서버리스로 정했고 platform, DB, AI 호출 위치는 미정으로 남겼다. 최종 제출 마감은 2026-12-14 23:59이고 코드는 아직 없다. 지도 데이터는 job family → 직업 → section → 항목의 관계형 구조이고(ADR-004), 근거는 항목에 연결된다.

### Decision

- API와 frontend 정적 파일은 Cloudflare Workers 하나로 배포한다.
- DB는 Cloudflare D1(SQLite)을 쓴다.
- AI 호출은 Worker에서 하고 API key는 Worker secret에 둔다. frontend에는 key를 두지 않는다.

### Alternatives

- AWS(Lambda + API Gateway + DynamoDB): IAM role, API Gateway route, 배포 도구를 따로 설정해야 한다. DynamoDB는 key-value 모델이라 직업·section·항목 사이의 join을 테이블 설계로 풀어야 한다.
- Vercel(Functions + 외부 Postgres): DB가 별도 서비스라 계정과 연결 설정이 하나 더 늘어난다.

### Consequences

- maintainability: 배포 설정이 `wrangler.toml` 하나에 모인다.
- testability: `wrangler dev`로 Worker와 D1을 local에서 같이 실행해 테스트한다.
- scalability: 요청 수에 맞춰 Worker 실행 단위가 늘어난다. D1은 DB 하나당 용량 제한이 있지만 1인용 기록 데이터는 그 안에 들어간다(측정하지 않음, 추정).
- dependency: 실행 환경과 DB가 Cloudflare에 묶인다. D1은 SQLite라 다른 SQL DB로 옮길 때 schema는 그대로 쓸 수 있다.
