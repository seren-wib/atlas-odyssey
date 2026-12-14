## 9. Release Management

<!-- release 조건에는 STP 1.5 exit와 SQAP 7.3 gate 통과를 가리킨다. -->

| 항목 | 내용 |
| --- | --- |
| version 규칙 | `v<major>.<minor>.<patch>`. 중간 발표 `v0.1.0`(tag 없음), 최종 발표 `v1.0.0` |
| release 조건 | `main` CI 통과, SQAP 7.3의 3 Implementation·4 Deployment gate 통과 |
| release note | GitHub Release 본문에 포함 PR 목록 |
| artifact 위치 | Cloudflare Workers 배포본(`npm run deploy`, Worker 이름 `atlas-odyssey`), git tag |
| 승인 | seren-wib. 배포와 D1·secret 작업은 seren-wib의 Cloudflare login이 필요하다 |

deploy 절차: `main`을 최신으로 맞춘 뒤 `npm run deploy`(build 후 `wrangler deploy`)를 실행하고, 배포본의 bundle 이름이 `dist/client/index.html`과 같은지 확인한다. D1 생성과 secret 등록(`wrangler secret put ANTHROPIC_API_KEY`)은 seren-wib의 Cloudflare login이 필요하다. SIP는 만들지 않는다(ADR-001).
product 인도는 SPMP 7.1 참조.
