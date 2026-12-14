# docs: write stage documents, demo scenario and final report source (#34)

## 작업 내용

- 구현(PR #26, #27, #29, #31, #33)이 끝난 뒤 template만 있던 단계 문서를 배포본, 코드, 테스트 기준으로 채웠다.
  - SRS: FR-1~19(영역 6개 파일), NFR-1~8, DR-1~5, UC-1~5, sitemap과 API 목록. FR마다 verification 열에 실제 테스트 이름을 적었다.
  - SPMP: 1~4, 5.1 역할 배정, 5.2~5.5, 6, 7, 9
  - SQAP: 최소 섹션(1, 4.1, 5.1.2, 5.2.1, 6.3, 6.7, 7.1~7.5). stage gate 4건, waiver W-1, non-conformance NC-1~3을 기록했다.
  - SCMP: 최소 섹션(2.1~2.3, 3.1, 3.3, 4.1~4.3, 4.5, 9)
  - `docs/specs/README.md` 문서 목록과 질문별 위치
- 시연 녹화 scenario `docs/demo/atlas-odyssey.mjs`: 기록 방법 세 가지(AI 문답, 직접 기록, AI 제안)를 보여주고, `DEMO_SAVE=1`일 때만 배포본 DB에 저장한다.
- 최종 보고서 source `docs/final-report/`(`body.html`, `build.cjs`, 그림 3장). 빌드한 docx·pdf는 표지에 실명이 들어가서 `.gitignore`로 뺐다. 표지 작성자는 환경 변수 `REPORT_AUTHOR`로 넣는다.

## 변경 파일

- `docs/specs/` (README, spmp, srs, sqap, scmp)
- `docs/demo/atlas-odyssey.mjs` (신규)
- `docs/final-report/body.html`, `build.cjs`, `img/` (신규)
- `docs/reports/34-stage-documents.md` (신규)
- `.gitignore`

## 테스트

- 코드 변경 없음. `npx vitest run` 45개 통과(파일 7개).
- 문서 consistency review(Sonnet agent)로 SRS의 테스트 이름 45개 인용, ID 정의, API 한도(50,000자, 30턴, 4,000자), status code를 코드와 대조했다. 불일치 9건(PR 번호 범위 표기, CI 시간, ADR-005 날짜, root node 이름, plugin 버전 표현, SIP 참조, traceability matrix 위치)을 고쳤다.
- 시연 scenario: 저장 없는 시험 녹화 5회, 저장 포함 최종 녹화 1회(151.5 s, AI 문답 3턴 통과).
- 보고서: PDF 8쪽을 페이지별로 렌더해 확인했다.

## 트러블슈팅

| 증상 | 원인 | 해결 |
| --- | --- | --- |
| 시연 녹화가 AI 문답 통과 전에 끝남 (4회) | AI 질문이 실행마다 달라 미리 쓴 답이 맞지 않음 | 질문 키워드로 답을 고르고, 저장 녹화는 통과 못 하면 저장 전에 멈추게 함 |
| DNS 항목 녹화가 218 s로 3분 초과 | 통과까지 6턴 | 2턴 통과 이력이 있는 "What is HTTP?" 항목으로 바꿈 |
| 보고서 첫 빌드 12쪽 | 장마다 쪽 나눔, 큰 그림 | 쪽 나눔 제거, 그림 축소, 그림 1장 제거로 8쪽 |

## 남은 과제

- NC-3: PR #24, #26, #27, #29, #31, #33의 작업 보고서가 없다.
- use case diagram, 조직도, WBS 그림이 없다. traceability matrix는 `trace.mjs`가 없어 비어 있다.
- 최종 발표(2026-12-18) 뒤 `v1.0.0` tag
