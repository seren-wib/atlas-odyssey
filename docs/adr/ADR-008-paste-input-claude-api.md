## ADR-008 AI 제안 입력은 텍스트 붙여넣기, 호출은 Worker에서 Claude API로

- Status: Accepted, 2026-12-14 (seren-wib 결정)

### Context

AI는 학습 자료를 읽고 근거 기록을 제안만 하고, 저장은 사용자가 확인할 때만 한다(CLAUDE.md). 입력 후보는 GitHub 커밋, 블로그 글 URL, 수업 노트였다. 최종 제출 마감은 2026-12-14 23:59이고 시연 영상에 이 기능이 들어간다. AI 호출은 Worker에서 하기로 했다(ADR-006).

### Decision

- 입력은 텍스트 붙여넣기 하나다. 블로그 글이나 수업 노트 본문을 textarea에 붙여넣는다.
- Worker가 Anthropic TypeScript SDK(`@anthropic-ai/sdk`)로 Claude API(`claude-opus-5-5`)를 호출하고, structured outputs로 항목 ID와 근거 후보를 JSON으로 받는다.
- API key는 Worker secret `ANTHROPIC_API_KEY`에 둔다. local 개발은 `.dev.vars`에 두고 레포에 커밋하지 않는다.

### Alternatives

- GitHub 커밋: public repo는 token 없이 읽을 수 있지만 시간당 60회 제한이 있고, 커밋 메시지만으로는 근거가 짧다.
- 블로그 URL: 블로그마다 HTML 구조가 달라 본문 추출이 실패할 수 있다.
- Cloudflare Workers AI: key가 필요 없지만 제공 모델의 한국어 추출 품질을 마감 전에 측정할 시간이 없다.

### Consequences

- testability: 외부 호출이 Claude API 하나라 테스트에서는 SDK client를 mock으로 바꿔 끼운다.
- dependency: AI 제안 기능이 Anthropic API와 계정 잔액에 묶인다. 호출마다 비용이 든다.
- 커밋·블로그 URL 입력은 시연 뒤 붙인다.
