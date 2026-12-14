### 3.5 AI 문답

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-15 | 항목 하나에 대해 Claude가 한 번에 질문 하나를 하고, 학습자 답을 받아 다음 질문이나 통과 판정을 돌려준다. 정답 한 번으로는 통과시키지 않고 개념과 실무 사용을 모두 설명했을 때 통과시킨다. | Must | test/tutor.test.ts "passes the item and the conversation to the tutor and returns its turn"; 배포본 `POST /api/tutor` 2턴, 첫 정답 뒤 `passed` false (2026-12-14) |
| FR-16 | Claude가 통과라고 해도 서버는 근거를 저장하지 않는다. 학습자 답이 하나도 없는 대화는 항상 `passed` false다. | Must | test/tutor.test.ts "does not save evidence by itself when the tutor says passed" |
| FR-17 | 통과하면 Claude가 쓴 요약을 보여주고, 사용자가 "학습 완료로 저장"을 누를 때 그 요약을 근거로 저장한다. 이유는 "AI 문답 통과"다. | Must | test/ui-manual-evidence.test.ts "saves the tutor's summary as evidence marked as an AI check" |
| FR-18 | 형식이 잘못된 대화(학습자 말로 끝나지 않음, 30턴 초과, 한 말이 4,000자 초과, 빈 말)는 400을 돌려준다. 없는 항목은 404다. | Must | test/tutor.test.ts "rejects a conversation that does not end with the learner", "returns 404 for an unknown item and 503 without a key" |
