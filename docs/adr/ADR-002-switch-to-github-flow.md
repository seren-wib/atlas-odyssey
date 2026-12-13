## ADR-002 Git Flow 간소화를 GitHub Flow로 교체

- Status: Accepted, 2026-12-13 (seren-wib 결정)

### Context

이 레포는 Git Flow 간소화(`main`, `develop`, `feature/*`, `release/*`)를 썼다. 평소 작업은 `develop`에 모으고, 발표 전에 `release/<버전>`을 따서 `main`과 `develop` 양쪽에 merge commit으로 넣는 규칙이었다.

2026-12-13 기준 상태는 다음과 같았다.

- `main`은 `develop`보다 43커밋 뒤였고 `main`에만 있는 커밋은 0개였다. 중간 발표 때 `release/v0.1.0`도 `v0.1.0` 태그도 만들지 않았다. `main`과 `release`는 규칙에만 있고 한 번도 쓰이지 않았다.
- 배포 환경이 없어서 `main` 머지가 배포라는 규칙도 실제로 동작하지 않았다.
- 최종 제출(2026-12-14 23:59)까지 하루가 남았고, seren-wib 혼자 PR을 한 번에 하나씩 연다(ADR-001). (2026-12-13 변경. 이전에는 "최종 발표(2026-12-23 예정)까지 10일"이었다. README의 잠정 날짜였고 실제 제출 마감은 2026-12-14다.)

### Decision

브랜치 전략을 GitHub Flow로 바꾼다. 상시 브랜치는 `main` 하나이고, 작업마다 `main`에서 `feature/<이슈번호>-<요약>`을 따서 PR로 `main`에 rebase merge한다. 발표 버전은 `main` 커밋에 태그(`v1.0.0`)로 표시한다. `develop`은 `main`에 합친 뒤 삭제한다.

### Alternatives

- Git Flow 간소화 유지: 1인 작업에서 `develop` → `release` → `main` 이동은 PR과 머지를 두 번 더 만든다. 지금까지 한 번도 쓰지 않은 단계를 마감 직전에 처음 쓰게 된다.
- Trunk-based development(`main`에 직접 커밋): PR이 없어지면 커밋 단위 review와 issue 연결이 사라진다. ADR-001이 채택한 `pr-workflow`의 issue → 브랜치 → PR 순서와 맞지 않는다.

### Consequences

- maintainability: 상시 브랜치가 하나라서 브랜치끼리 어긋날 일이 없다. ruleset도 `main` 하나만 관리한다.
- testability: 모든 변경이 `main`으로 가는 PR 하나를 거치므로 CI를 붙일 곳도 하나다.
- 비용: 발표 버전을 동결할 `release` 브랜치가 없다. 발표 직전에는 `main`에 머지하는 PR을 멈추는 것으로 대신한다.
- 배포 환경이 생기면 `main` 머지가 곧 배포가 되므로, 그때 배포 전 확인 단계를 다시 정한다.
