## 6. Additional Considerations

### 6.1 Contract Review

<!-- 외주일 때 계약의 산출물 목록과 SPMP 7.2를 대조한다. 자기 project면 "해당 없음. <이유>". -->

- 

### 6.2 Quality Measurement

5.1.5와 5.2.4 참조.

### 6.3 Waivers and Deviations

<!-- 규칙을 따르지 않으려면 먼저 승인을 받는다. 요청은 issue(label `qa:waiver`)로 하고 대상 규칙(문서·section), 범위와 기간, 이유, 생기는 위험과 보완 조치를 적는다. QA가 평가하고 개발자가 승인한다. 외주면 계약 산출물에 걸리는 것은 의뢰인이, process만 걸리는 것은 개발자가 승인한다. 요청 팀, PM, QA는 승인하지 못한다. 1인 project는 개발자가 승인하고 7.4에 `자기 승인`으로 적으며, 다음 gate에서 문서를 쓰지 않은 사람이 다시 본다. 기간이나 조건이 끝나면 만료된다. 기록은 7.4. -->

1. 

| 항목 | 내용 |
| --- | --- |
| 요청 방법 | GitHub issue label `qa:waiver` |
| 요청에 적는 것 | 대상 규칙, 이유, 만료 |
| 평가 | DEV가 영향을 적는다 |
| 승인자 | seren-wib. 1인 결정이라 7.4에 `자기 승인`으로 적는다 |
| 승인하지 못하는 팀 | DEV(요청한 쪽) |
| 만료 | 최종 발표 2026-12-18 |

### 6.4 Task Repetition

<!-- 예: gate 뒤에 그 단계 문서가 바뀌면 consistency review를 다시 한다. -->

| 다시 하는 조건 | 다시 하는 QA task |
| --- | --- |
|  |  |

### 6.5 Risks to Performing SQA

<!-- QA 수행 자체의 위험(gate 직전 QA 담당자의 시간 부족으로 gate review를 못 함, independence 약화). project risk는 SPMP 5.2. -->

| 위험 | 영향 | 대응 |
| --- | --- | --- |
|  |  |  |

### 6.6 Communications Strategy

<!-- QA 결과는 PM을 거치지 않고 개발자(팀 project면 팀장)에게 직접 보고한다. project 전체의 보고 체계는 SPMP 5.5가 원본이다. -->

| 대상 | 내용 | 채널 | 시점 |
| --- | --- | --- | --- |
| 개발자 (팀 프로젝트면 팀장, 외주면 의뢰인) |  |  |  |
| 위반 팀 |  |  |  |
| PM |  |  |  |

### 6.7 Non-conformance Process

<!-- process 위반은 TDD 순서 생략, review 없는 merge, gate 전에 다음 단계 시작, 소유 팀이 아닌 사람의 문서 수정, ADR 없는 결정, baseline 없는 release 같은 것이다. product 불일치는 문서와 code, 문서와 문서가 어긋난 것이다. test로 찾은 결함은 STP 1.8이 원본이고 여기에 다시 적지 않는다. -->

| 종류 | 예 | 원본 |
| --- | --- | --- |
| process 위반 | SRS 확정 전 구현, `main` 직접 커밋 | CLAUDE.md, CONTRIBUTING.md, SCMP 4.2 |
| product 불일치 | SRS와 다르게 동작하는 화면이나 API | SRS 3 |
| 결함 |  | STP 1.8 |

<!-- 기한 안에 조치가 없으면 개발자(팀 project면 팀장)에게 올린다. 기록은 7.5. -->

1. issue(label `qa:nc`)로 등록한다.
2. severity를 분류한다.
3. 위반 팀이 시정 조치한다.
4. QA가 확인하고 종결한다.
5. 같은 위반이 반복되면 예방 조치를 남긴다(SPMP 9.6 회고 표나 ADR).

| severity | 뜻 | 기한 |
| --- | --- | --- |
| gate 차단 | 고치기 전에는 다음 단계로 못 간다 | 즉시 |
| 다음 gate 전 | 다음 gate까지 고친다 | 다음 gate |
| 기록만 | 기록하고 고치지 않는다 | - |
