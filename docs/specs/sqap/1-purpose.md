## 1. Purpose and Scope

<!-- QA = process 품질(예방: review, audit, 규칙 준수 확인)이고 이 문서가 원본이다. QC = product 품질(검출: test 실행, acceptance)이고 STP 2~4, STP 1.8, STP 9가 원본이다. 이 문서는 QC 내용을 반복하지 않는다. -->

- 목적: atlas-odyssey가 레포 규칙(CLAUDE.md, CONTRIBUTING.md, ADR)대로 만들어졌는지 확인하고, 어긋난 것을 non-conformance로 남긴다.
- 범위 (대상 product, 단계, 팀): web app 코드와 단계 문서(SPMP, SRS, SQAP, SCMP), 0 Plan부터 4 Deployment까지, 담당 `DEV`와 seren-wib.
- 범위 밖: test 설계와 실행(QC, STP 대신 SRS verification 열과 CI), SDD·STP·SIP·SMP(ADR-001로 만들지 않음).
