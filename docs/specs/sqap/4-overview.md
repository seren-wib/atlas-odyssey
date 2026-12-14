## 4. SQA Plan Overview

### 4.1 Organization and Independence

<!-- 보고선은 개발자(팀 project면 팀장, 외주면 의뢰인)이고 PM을 거치지 않는다. QA는 code와 product 문서를 쓰지 않는다. 겸직은 SPMP 5.1 역할 배정 표가 원본이고 여기에는 QA에 해당하는 것만 적는다. 한계에는 같은 GitHub 계정을 쓰는 것처럼 independence가 약해지는 점을 적는다. -->

| 항목 | 내용 |
| --- | --- |
| 보고선 | seren-wib (개발자) |
| QA가 하지 않는 일 | 코드와 product 문서 작성, PR마다 review |
| 겸직 | QA 담당이 따로 없다(SPMP 5.1). gate 판정은 seren-wib가 한다 |
| escalation 경로 | 없음. seren-wib가 최종 결정자다 |
| independence의 한계 | 문서와 코드를 쓴 Claude(`DEV`)와 판정하는 seren-wib 둘뿐이고, seren-wib는 PO도 겸한다. 독립 QA가 없어서 이 문서의 gate 기록은 자기 점검이다 |

### 4.2 Software Product Risk

<!-- risk 자체는 원본 문서에 있다. 여기에는 그 risk 때문에 어느 QA activity를 늘리거나 줄였는지만 적는다. -->

| product risk | 원본 (SPMP 5.2·SDD 9.1·STP 1.9) | QA activity에 주는 영향 |
| --- | --- | --- |
|  |  |  |

### 4.3 Tools

<!-- project 진행 tool 전체는 SPMP 3.2가 원본이다. -->

| 용도 | tool | 비고 |
| --- | --- | --- |
| consistency review |  |  |
| audit 증거 수집 |  |  |
| record 보관 |  |  |

### 4.4 Standards, Practices and Conventions

<!-- 규칙 본문을 옮겨 적지 않는다. coding rules는 SDD 2.2, commit·PR은 CONTRIBUTING.md와 SCMP 4, test 이름은 STP 1을 가리킨다. -->

| 대상 | 규칙 원본 | 강제 방법 |
| --- | --- | --- |
| 문서 형식 |  |  |
| requirement ID |  |  |
| coding rules |  |  |
| commit·PR |  |  |
| 테스트 이름 |  |  |
| 그림 |  |  |

### 4.5 Effort, Resources and Schedule

<!-- 단계마다 한 행. 일정 원본은 SPMP 3이고 여기에는 QA가 움직이는 시점만 적는다. QA는 stage gate와 정기 audit에서만 일하고 PR마다 일하지 않는다(PR은 SCMP 4.1). -->

| 단계 | QA activity | 시점 | 예상 effort |
| --- | --- | --- | --- |
|  |  |  |  |
