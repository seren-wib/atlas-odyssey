## 3. Functional Requirements

<!-- 영역마다 file 하나: <번호>-<area>.md. -->

- authentication: 뺌. 사용자가 seren-wib 1인이라 login이 없다(ADR-007).
- authorization: 뺌. 같은 이유로 권한 구분이 없다.
- 근거 수정·삭제: 뺌. 이번 범위에서 구현하지 않았다. 잘못 저장한 근거는 D1에서 직접 지운다. 다음 차수 후보다.
- 목록 search·sort·pagination: 뺌. 지도와 학습 순서가 목록을 대신한다.
- 예외 흐름: FR-3, FR-11, FR-13, FR-18, FR-19로 넣었다.

| file | 영역 | ID 범위 |
| --- | --- | --- |
| [1-map.md](1-map.md) | 지도 | FR-1 ~ FR-5 |
| [2-route.md](2-route.md) | 학습 순서 | FR-6 ~ FR-8 |
| [3-evidence.md](3-evidence.md) | section과 직접 기록 | FR-9 ~ FR-11 |
| [4-suggest.md](4-suggest.md) | AI 제안 | FR-12 ~ FR-14 |
| [5-tutor.md](5-tutor.md) | AI 문답 | FR-15 ~ FR-18 |
| [6-common.md](6-common.md) | 공통 | FR-19 |
