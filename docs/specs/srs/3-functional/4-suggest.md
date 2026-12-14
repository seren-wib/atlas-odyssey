### 3.4 AI 제안

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-12 | 직업 하나와 붙여넣은 글(블로그 글, 수업 노트, 커밋 설명)을 받아 Claude가 근거 후보(항목, 발췌, 이유)를 돌려준다. 그 직업의 항목 목록에 없는 항목 id는 버린다. | Must | test/api.test.ts "sends the role's items to the suggester and keeps only known item ids"; 배포본 `POST /api/suggest` 200 (2026-12-14, 4.31 s, 제안 3건) |
| FR-13 | 빈 글이나 50,000자를 넘는 글은 400을 돌려주고 Claude를 부르지 않는다. | Must | test/api.test.ts "rejects empty text" |
| FR-14 | 근거 후보는 사용자가 "확인"을 누를 때만 근거로 저장하고, "건너뛰기"를 누르면 저장하지 않는다(DR-3). | Must | `POST /api/suggest`는 evidence를 쓰지 않는다 (handler에 INSERT 없음); 화면 확인: 시연 영상 2026-12-14, 확인 1건만 저장(D1 evidence id 5) |
