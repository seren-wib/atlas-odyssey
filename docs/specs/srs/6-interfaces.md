## 6. External Interfaces

### 6.1 Sitemap

screen navigation 그림은 아직 그리지 않았다(2026-12-14). URL은 `/` 하나이고, 화면 전환은 React 상태로 한다.

```
/                     첫 화면: job family 섬 5개 (FR-1)
└─ family 지도         radial skill tree (FR-2)
   ├─ 학습 순서 panel   leaf 클릭 (FR-6, FR-7)
   ├─ 공유 section panel root 클릭 (FR-8)
   ├─ section panel    section 클릭 (FR-9 ~ FR-11, FR-15 ~ FR-18)
   └─ AI 제안 panel    "AI 제안" 버튼 (FR-12 ~ FR-14)
```

| navigation 종류 | 대상 화면·경로 | 표기 (sitemap·diagram) |
| --- | --- | --- |
| main | 첫 화면 ↔ family 지도 ("← 학습 지도") | 위 tree의 첫 두 단계 |
| local | family 지도 안의 오른쪽 panel 4종 | 위 tree의 panel 행 |
| associative | 학습 순서·공유 section panel → section panel | panel 행에서 section panel로 |
| utility | 해당 없음. login, 설정, 검색 화면이 없다 | - |

### 6.2 API

Worker 하나가 정적 파일과 아래 API를 같이 내보낸다. 응답은 JSON이고, error는 `{ "error": "<message>" }`다.

```
GET  /api/families              family 목록과 근거 수 (FR-1)
GET  /api/families/:id/tree     직업별 가지와 section (FR-2, FR-3)
GET  /api/sections/:id          section의 항목과 근거, 같은 section의 다른 가지 (FR-9)
POST /api/evidence              근거 한 행 저장 → 201 (FR-10, FR-11, FR-14, FR-17)
POST /api/suggest               붙여넣은 글에서 근거 후보 (FR-12, FR-13, FR-19)
POST /api/tutor                 AI 문답 한 턴 (FR-15, FR-16, FR-18, FR-19)
```

외부 interface: Claude API `POST /v1/messages` (model `claude-opus-5-5`, structured output). Worker에서만 부른다(ADR-008).
