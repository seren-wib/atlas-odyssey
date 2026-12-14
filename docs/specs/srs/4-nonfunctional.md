## 4. Non-functional Requirements

<!-- 점검 기준: ISO/IEC 25010:2023. -->

- safety: 해당 없음. 사람, 재산, 환경에 해를 줄 수 있는 동작(물리 장치, 결제)이 없다.
- i18n: 해당 없음. 사용자가 1인이고 화면 문구는 한국어 하나다.

| ID | category | requirement | priority | measurement |
| --- | --- | --- | --- | --- |
| NFR-1 | performance | AI 제안과 AI 문답은 요청 1회에 10 s 안에 응답한다. | Should | 배포본에 curl로 요청해 응답 시간을 잰다 (2026-12-14: 제안 4.31 s, 문답 4.82 s·4.57 s) |
| NFR-2 | performance | family 지도는 클릭부터 렌더까지 200 ms 안에 열린다. | Should | local browser에서 클릭~렌더 3 frame 시간을 잰다 (2026-12-14: 1,336 ms → 78 ms) |
| NFR-3 | security | Claude API key는 Worker secret에만 두고 browser로 내려가는 bundle과 레포에 넣지 않는다(ADR-008). | Must | `dist/client`와 git 이력에서 key 접두어 `sk-ant`를 grep해 0건 |
| NFR-4 | privacy | login, 개인정보 수집, 제3자 분석 script가 없다. | Must | 화면과 `src/`에 login form, cookie 설정, 외부 script가 0개 |
| NFR-5 | 비용 | 직접 관리하는 서버(VM)는 0대다. Cloudflare Workers와 D1 무료 한도 안에서 운영한다(ADR-005, ADR-006). | Must | Cloudflare 대시보드의 Workers·D1 사용량이 무료 한도 이하 |
| NFR-6 | reliability | Claude가 요청을 거절(`refusal`)하면 server-side fallback으로 다른 model이 답한다. | Should | `worker/suggest.ts`, `worker/tutor.ts`의 요청에 `fallbacks: "default"`와 beta `server-side-fallback-2026-07-01`이 있다 |
| NFR-7 | maintainability | `main` 대상 PR마다 type check(`tsc -b`)와 test(`vitest run`)가 통과해야 머지한다. | Must | GitHub Actions `CI` check 결과 (CI가 생긴 PR #26 뒤 머지한 PR #26, #27, #29, #31, #33 전부 통과, PR 실행 16~27 s) |
| NFR-8 | maintainability | AI 호출은 함수 타입(`Suggester`, `Tutor`)으로 분리해 model 없이 API routing과 검증 규칙을 test한다. | Should | test에서 Claude API 호출 0회 (vitest가 network 없이 45개 통과) |
