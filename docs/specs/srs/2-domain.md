## 2. Domain Requirements

<!-- 어디서나 지키는 업무 규칙. ID는 DR-n, 다시 매기지 않는다. -->

| ID | requirement |
| --- | --- |
| DR-1 | 항목의 상태는 근거가 있는지 없는지로만 정한다. 수준(lv 1~4)은 기록하지 않는다(ADR-003). |
| DR-2 | 근거는 항상 발췌(excerpt)와 이유(reason)를 가진다. 둘 중 하나라도 비어 있으면 저장하지 않는다. |
| DR-3 | AI는 근거를 저장하지 않는다. 근거 저장은 사용자가 화면에서 저장·확인 버튼을 누를 때만 일어난다(ADR-008). |
| DR-4 | 지도 구조는 job family → 직업 → PART → section → 항목이다(ADR-004). |
| DR-5 | 같은 이름의 section이 여러 직업에 있어도 직업마다 따로 저장하고, 근거도 직업별 항목에 따로 붙는다. |

### 2.1 Logical Data Requirements

| 정보 | 사용하는 FR | 접근 빈도 | 보존 기간 | 무결성 조건 |
| --- | --- | --- | --- | --- |
| job family, 직업, section, 항목 (지도) | FR-1 ~ FR-9, FR-12, FR-15 | 화면을 열 때마다 읽기. seed로만 쓴다 | project 기간 전체 | 직업은 family를, section은 직업을, 항목은 section을 참조한다(foreign key) |
| 근거 | FR-1, FR-7, FR-9 ~ FR-11, FR-14, FR-17 | 저장할 때 한 행 쓰기, 화면을 열 때 읽기 | 기한 없음 (삭제 기능 없음) | 존재하는 항목만 참조한다. excerpt와 reason은 빈 문자열이 아니다(DR-2). 저장 시각을 남긴다 |
