### 3.6 공통

| ID | requirement | priority | verification |
| --- | --- | --- | --- |
| FR-19 | Claude key가 설정되지 않았으면 AI 제안과 AI 문답은 503과 설정 위치(local `.dev.vars`, production Worker secret)를 알려주는 메시지를 돌려주고, 화면은 그 메시지를 보여준다. | Must | test/api.test.ts "returns 503 when the API key is not set"; test/tutor.test.ts "returns 404 for an unknown item and 503 without a key" |
