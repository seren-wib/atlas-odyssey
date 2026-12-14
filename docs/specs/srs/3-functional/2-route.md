### 3.2 학습 순서

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-6 | leaf node(직업)를 누르면 오른쪽 panel에 그 직업의 section을 roadmap 순서대로 번호를 붙여 PART별로 묶어 보여준다. section을 누르면 그 section을 연다. | Must | test/ui-route.test.ts "keeps the roadmap order and numbers every step", "groups consecutive steps under their part" |
| FR-7 | 학습 순서 panel의 시작 버튼은 근거가 없는 항목이 남은 첫 section을 연다. 근거가 하나도 없으면 "1단계부터 시작", 아니면 "N단계 이어서"라고 쓰고, 모든 section이 차면 버튼 대신 완료 문구를 보여준다. | Must | test/ui-route.test.ts "is the first section that still has unlearned items", "is null when every section is done" |
| FR-8 | root node(CS Fundamentals, 지도에는 "CS"로 표시)를 누르면 두 직업 이상에 있는 section 이름을 공유하는 직업 수가 많은 순서로 보여주고, 직업 이름을 누르면 그 직업의 section을 연다. | Should | test/ui-route.test.ts "lists section titles found on two or more branches, most shared first", "points at each branch's own section" |
