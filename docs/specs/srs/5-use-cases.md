## 5. Use Cases

use case diagram은 아직 그리지 않았다(2026-12-14).

### 5.1 Actors

- 학습자: seren-wib. 유일한 사람 actor다.
- Claude API: 외부 system. AI 제안과 AI 문답에서 Worker가 부른다.

### UC-1 학습 순서를 따라 시작하기

1. 학습자가 첫 화면에서 job family 섬을 하나 누른다. system은 그 family의 radial skill tree를 그린다.
2. 학습자가 leaf node(직업)를 누른다. system은 오른쪽 panel에 PART별 학습 순서를 번호와 함께 보여준다.
3. 학습자가 시작 버튼을 누른다. system은 근거가 남지 않은 첫 section을 연다. 모든 section이 찼으면 버튼 대신 완료 문구를 보여주고 끝난다.
4. 학습자가 section의 항목과 저장된 근거를 본다.

- 관련 requirement: FR-1, FR-2, FR-6, FR-7, FR-9

### UC-2 AI 문답으로 항목 익히기

1. 학습자가 항목의 "AI랑 학습"을 누른다. system은 Claude API에 항목 정보를 보내 첫 질문을 받아 보여준다. key가 없으면 503 메시지를 보여주고 끝난다.
2. 학습자가 답을 쓰고 보낸다. system은 대화 전체를 Claude API에 보내 다음 질문이나 판정을 받는다.
3. 통과가 아니면 2로 돌아간다. 학습자는 "그만하기"로 언제든 끝낼 수 있고, 그때 아무것도 저장하지 않는다.
4. 통과면 system은 Claude가 쓴 요약과 "학습 완료로 저장", "저장 안 함" 버튼을 보여준다.
5. 학습자가 "학습 완료로 저장"을 누르면 system은 요약을 근거로 저장하고 지도와 학습 순서의 숫자를 갱신한다.

- 관련 requirement: FR-15, FR-16, FR-17, FR-18, FR-19

### UC-3 직접 근거 남기기

1. 학습자가 항목의 "익혔어 · 근거 남기기"를 누른다.
2. 학습자가 메모(배포 주소, 커밋 링크, 한 일)를 쓰고 저장한다. 메모가 비어 있으면 저장 버튼이 동작하지 않는다.
3. system은 메모를 근거로 저장하고 항목에 "근거 1"을 표시한다.

- 관련 requirement: FR-10, FR-11

### UC-4 붙여넣은 글로 AI 제안 받기

1. 학습자가 직업 화면에서 "AI 제안"을 누르고 글을 붙여넣은 뒤 "제안 받기"를 누른다. 글이 비어 있으면 버튼이 동작하지 않는다.
2. system은 그 직업의 항목 목록과 글을 Claude API에 보내 근거 후보를 받고, 목록에 없는 항목은 버린 뒤 보여준다. 찾은 게 없으면 "찾은 근거가 없어요"를 보여주고 끝난다.
3. 학습자가 후보마다 "확인" 또는 "건너뛰기"를 누른다. system은 확인한 후보만 근거로 저장한다.

- 관련 requirement: FR-12, FR-13, FR-14, FR-19

### UC-5 여러 직업이 공유하는 section 보기

1. 학습자가 지도 가운데 root node(CS Fundamentals)를 누른다.
2. system은 두 직업 이상에 있는 section을 공유 수 순서로 보여준다.
3. 학습자가 직업 이름을 누르면 system은 그 직업의 section을 연다.

- 관련 requirement: FR-8, FR-9

### 5.2 Traceability Matrix

<!-- 아래 block은 node .github/scripts/trace.mjs가 생성한다. 이 레포에는 trace.mjs가 아직 없어서 비어 있다. 테스트 이름이 FR ID로 시작하지 않아서 생성해도 test 열이 비고, FR별 test는 SRS 3 verification 열에 이름으로 적었다. -->

<!-- trace:start -->
<!-- trace:end -->
