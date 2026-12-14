## 1. Project Identification

atlas-odyssey는 개발자가 배운 것을 직업 roadmap 지도 위에 근거와 함께 기록하는 개인 학습 지도 web app이다. job family 5개, 직업 29개, section 451개, 항목 3,287개를 radial skill tree로 보여주고, 항목마다 근거(직접 쓴 메모, AI 제안을 확인한 발췌, AI 문답 통과 요약)를 남긴다. AI는 근거를 제안하거나 판정만 하고 저장은 사용자가 버튼을 누를 때만 한다.

| 항목 | 내용 |
| --- | --- |
| 이름 | atlas-odyssey (`github.com/seren-wib/atlas-odyssey`, 배포본 `https://atlas-odyssey.smeteor0213.workers.dev`) |
| 개발 | seren-wib, Claude |
| 유형 | web service (React frontend + API), DB(D1), 외부 연동(Claude API) |
| 마감 | 2026-12-14 23:59 (최종 제출: 보고서 8쪽, 시연 영상 1~3분), 최종 발표 2026-12-18 14:00 |
| 배경 | 2026-09-21 레포 생성과 협업 규칙 구성. 2026-11-05 중간 제출(계획서, SRS 초안, AI workflow). 2026-12-13 workflow를 전역 skill과 레포 단계 문서로 교체(ADR-001), GitHub Flow로 전환(ADR-002), 범위 결정(ADR-003, ADR-004), 서버리스 결정(ADR-005). 2026-12-14 platform·frontend·AI 입력 결정(ADR-006~008), 구현·배포(PR #26, #27, #29, #31, #33), 시연 영상·보고서 작성, 이 단계 문서 작성 |
