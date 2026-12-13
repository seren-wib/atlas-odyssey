## ADR-004 학습 지도를 job family → 직업 radial skill tree 두 단계로 구성

- Status: Accepted, 2026-12-13 (seren-wib 결정)

### Context

지도의 기술 항목은 seren-wib가 이전 project(my-status)에서 추출한 roadmap을 쓴다. 그중 직업 roadmap은 29개이고 항목은 합계 3,090개다(직업당 평균 약 106개). 29개 직업을 한 화면에 모두 그리면 노드가 수천 개가 되어 읽을 수 없다. 여러 직업이 같은 기술(Linux, Docker, Git 등)을 요구하므로 tree 구조에서는 한 기술이 여러 branch에 걸친다.

### Decision

- 화면은 두 단계다. 첫 화면은 job family 목록이고, job family 하나를 열면 그 family의 radial skill tree가 나온다.
- radial skill tree에서 root는 기반 기술, leaf node는 최종 직업, root에서 leaf node까지의 branch는 그 직업에 필요한 기술이다.
- 여러 직업이 요구하는 기술은 직업 branch마다 각각 표기한다.

### Alternatives

- 29개 직업을 한 radial tree에 모두 표시: 노드 수가 너무 많아 읽을 수 없다.
- 겹치는 기술을 노드 하나로 두고 여러 branch가 공유(DAG): branch가 교차해 radial 배치가 깨진다.

### Consequences

- maintainability: 표기만 복제하고 기술 자체는 하나로 둘지, 데이터도 복제할지는 SRS에서 정한다.
- 비용: 같은 기술이 화면에 여러 번 나와 노드 수가 늘어난다. job family로 나눠 한 화면의 직업 수를 2~8개로 줄여 상쇄한다.
- 미정: job family 구분, root에 놓을 기반 기술 범위, 노드에 기록하는 상태.
