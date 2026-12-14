# Contributing

작업 흐름은 issue → feature 브랜치 → PR → 머지 순서다. 한 번에 PR 하나만 열고, 머지한 뒤 다음 PR을 연다. 바꾼 이유는 [ADR-001](docs/adr/ADR-001-replace-flow-skills-with-global-workflow.md).

## 문서

단계 문서 원본은 [docs/specs/](docs/specs/README.md), 결정 기록은 [docs/adr/](docs/adr/README.md)다. 변경 종류마다 고치는 문서가 정해져 있다.

| 변경 | 문서 |
| --- | --- |
| requirement | SRS |
| 범위·일정·결정 | SPMP 2·3, `docs/adr/` |
| 품질 점검·stage gate | SQAP |
| 브랜치·release·workflow | SCMP |

문서는 소유 팀만 고치고, 다른 팀은 `team:<code>` issue로 요청한다.

## 브랜치 전략 — GitHub Flow

| 브랜치 | 수명 | 역할 | 따는 곳 | 머지 대상 |
| --- | --- | --- | --- | --- |
| `main` | 상시 | 유일한 상시 브랜치. 발표 버전은 태그로 표시 | — | — |
| `feature/<이슈번호>-<요약>` | 작업 하나 | 개별 작업 | `main` | `main` |

- `main`에 직접 커밋하지 않는다. 모든 변경은 PR로 들어간다.
- 작업 하나당 feature 브랜치 하나. 예: `feature/12-login-form`
- `develop`, `release`, `hotfix` 브랜치는 쓰지 않는다. 바꾼 이유는 [ADR-002](docs/adr/ADR-002-switch-to-github-flow.md).

## 테스트와 CI

테스트는 Vitest로 돌린다(`npm test`). CI(`.github/workflows/ci.yml`)는 `main` 대상 PR과 `main` push마다 `tsc -b`와 `vitest run`을 실행한다.

## 머지 방식

`feature/*` → `main`은 rebase merge만 허용한다. TDD 커밋(test → feat → refactor)을 한 줄 히스토리에 그대로 남긴다.

rebase merge는 커밋이 전부 그대로 올라가므로 커밋 하나하나가 아래 컨벤션을 지켜야 한다. 머지 후 커밋 해시가 바뀌므로 feature 브랜치는 머지 직후 삭제한다.

## 릴리스

| 버전 | 시점 |
| --- | --- |
| `v1.0.0` | 최종 발표 |

발표 버전이 들어간 `main` 커밋에 `v<버전>` 태그를 단다. 중간 발표(`v0.1.0`)는 태그 없이 지나갔다.

## 커밋 컨벤션 — Conventional Commits

```
<type>(<scope>): <summary>
```

- `scope`는 생략 가능.
- `summary`는 영어, 명령형, 소문자로 시작, 마침표 없음.

| type | 용도 |
| --- | --- |
| `feat` | 기능 추가 |
| `fix` | 버그 수정 |
| `test` | 테스트 추가·수정 |
| `refactor` | 동작 변경 없는 코드 개선 |
| `docs` | 문서 |
| `style` | 포맷팅 (동작 변경 없음) |
| `chore` | 설정, 의존성 등 기타 |
| `ci` | CI 설정 |

TDD 작업의 커밋 예:

```
test: add failing cases for date parsing
feat: implement date parsing
refactor: extract parse helper
```
