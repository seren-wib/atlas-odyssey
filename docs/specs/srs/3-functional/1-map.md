### 3.1 지도

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-1 | 첫 화면은 job family 5개를 보여주고, family마다 직업 목록, 전체 항목 수, 근거가 있는 항목 수를 보여준다. | Must | `GET /api/families`가 200과 family별 `totalItems`·`evidencedItems`를 돌려준다 (test/api.test.ts "lists families with roles and evidence counts") |
| FR-2 | family를 열면 직업마다 가지 하나인 radial skill tree를 그린다. 같은 직업 목록은 매번 같은 모양으로 그린다. | Must | `GET /api/families/:id/tree`가 직업마다 가지 하나를 돌려준다 (test/api.test.ts "returns one branch per role with section counts"); `layoutRadial`이 같은 입력에 같은 좌표를 낸다 (test/ui-radial.test.ts "is deterministic for the same roles") |
| FR-3 | 없는 family를 열면 404를 돌려준다. | Must | `GET /api/families/<없는 id>/tree` → 404 (test/api.test.ts "returns 404 for an unknown family") |
| FR-4 | 가지 하나에 section이 10개를 넘으면 10개만 그리고 나머지는 `+N` 표시로 묶는다. `+N`을 누르면 전부 펼친다. | Should | test/ui-radial.test.ts "caps a long spoke at 10 sections with a +N tag and expands on request", "keeps exactly 10 sections without a tag" |
| FR-5 | section 이름 label은 아무것도 고르지 않았을 때 보이지 않고, 고른 직업의 가지와 열린 section이 속한 가지에만 보인다. | Should | test/ui-labels.test.ts 3건 ("shows no section labels until something is picked" 외) |
