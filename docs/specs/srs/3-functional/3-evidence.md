### 3.3 section과 직접 기록

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-9 | section을 열면 항목마다 이름, 설명, 저장된 근거(발췌, 이유, 날짜)를 보여주고, 같은 이름 section이 있는 다른 직업 가지도 보여준다. | Must | `GET /api/sections/:id` 200 (test/api.test.ts "returns items with evidence and the same section on other branches") |
| FR-10 | 사용자가 항목에 직접 쓴 메모를 근거로 저장한다. 발췌는 메모, 이유는 "직접 기록"이다. 빈 메모는 저장하지 않는다. | Must | `POST /api/evidence` 201과 evidence 한 행 (test/api.test.ts "saves confirmed evidence"); test/ui-manual-evidence.test.ts "turns the learner's note into an evidence request", "refuses an empty note, since every record needs its evidence" |
| FR-11 | 없는 항목에 근거를 저장하려 하면 404를 돌려주고 아무것도 쓰지 않는다. | Must | test/api.test.ts "rejects an unknown item" |
