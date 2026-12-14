# atlas-odyssey

CUVIC 바이브 코딩 대회 개인 출품작. 대회 규칙은 `docs/competition-rules.md`.

주제: 개인 학습 지도. 배운 것을 지도(분야 → 로드맵 → PART → 섹션 → 서브섹션 → 항목) 위에 근거와 함께 기록한다. 항목별 수준(lv 1~4)은 기록하지 않는다(ADR-003). AI는 커밋·블로그 글·수업 노트를 읽고 기록을 제안만 하고, 저장은 프론트엔드에서 사용자가 확인할 때만 한다. frontend는 React + Vite, 사용자는 seren-wib 1인이다(ADR-007).

단계 문서는 `docs/specs/`가 원본이다. `docs/specs/README.md`부터 읽는다. 결정 기록은 `docs/adr/`. 중간 제출 Google Docs(`README.md` 링크)는 제출 기록이고 원본이 아니다.

## 작업 흐름

issue·브랜치·커밋·PR·머지는 전역 skill `pr-workflow`, 단계 문서와 결정 기록은 전역 skill `project-docs`를 따른다. 예전 레포 전용 flow skill 5개는 `docs/archive/flow-skills/`에 보관만 하고 따르지 않는다(ADR-001).

- 브랜치 이름·커밋 컨벤션·머지 방식·릴리스: `CONTRIBUTING.md`
- 개발 방식: TDD (실패하는 테스트 → 구현 → 리팩토링)
- 보고서: `docs/reports/N-<요약>.md` (파일명 영어, 내용 한국어)
- 문서 범위: SPMP, SRS, SQAP, SCMP 최소 섹션(ADR-001). SDD·STP·SIP·SMP는 만들지 않는다

## 문서 갱신 규칙

문서 갱신은 작업의 일부다. 코드를 바꾸면 관련 문서·설정을 같은 브랜치·같은 PR에서 갱신한다.

도구를 추가할 때(예: Python 포매터) 해당하는 것을 전부 갱신한다:

- 의존성 목록 (`requirements.txt`, `pyproject.toml` 등)
- `.vscode/settings.json`, `.vscode/extensions.json`
- `.editorconfig`
- `.gitignore`
- CI 워크플로
- 문서 (설치·실행 방법)

## GitHub

- 원격: `github.com/seren-wib/atlas-odyssey` (public)
- 브랜치 전략: GitHub Flow(ADR-002). 기본 브랜치 `main` 하나. squash merge 비활성
- 룰셋: `main`(rebase merge만). 삭제·force push 금지, PR 필수, 승인 0명
- `main`에 직접 커밋·푸시하지 않는다. 필요해 보이면 멈추고 사용자에게 알린다

## 배포

서버리스(ADR-005). 직접 관리하는 서버(VM)는 두지 않는다. API와 frontend는 Cloudflare Workers, DB는 D1이다. AI 호출은 Worker에서 하고 API key는 Worker secret에 둔다(ADR-006).

배포는 `npm run deploy`로 하고, D1 생성·secret 등록·배포는 seren-wib가 Cloudflare에 로그인(`npx wrangler login`)해야 할 수 있다.

## 환경

- WSL(Ubuntu)과 macOS를 오가며 작업한다
- 줄바꿈은 `.gitattributes`가 LF로 고정한다. `core.autocrlf`는 건드리지 않는다
- gh: WSL은 GitHub 공식 apt 저장소의 최신판(Ubuntu 기본 저장소의 2.45는 `gh pr edit`가 실패함), macOS는 `brew install gh`

### 셸

- `gh ... --body "..."`에 백틱이 들어가면 명령 치환된다. 본문은 따옴표 친 heredoc(`<<'EOF'`)으로 `--body-file -`, 커밋 메시지는 `git commit -F -`. 임시 파일을 레포에 만들지 않는다
