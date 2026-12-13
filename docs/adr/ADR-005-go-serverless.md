## ADR-005 배포를 VM 서버에서 서버리스로 교체

- Status: Accepted, 2026-12-13 (seren-wib 결정)

### Context

중간 제출까지의 배포 계획은 Oracle Cloud Always Free ARM A1 VM(서울 리전, 재고가 없으면 춘천)이었고, 예비는 GCP e2-micro였다. 서버 설정은 레포에 코드로 남기기로 했다. 2026-12-13 기준 VM은 확보하지 않았고 서버 설정 코드도 없다. 최종 제출 마감은 2026-12-14 23:59다.

### Decision

배포는 서버리스로 한다. 직접 관리하는 VM은 두지 않는다. platform(예: Cloudflare Workers, Vercel)과 배포 방식은 아직 정하지 않았다.

### Alternatives

- Oracle Cloud ARM A1 VM: 인스턴스 확보, OS·reverse proxy·DB 설정, 서버 설정 코드화를 마감 전에 처음부터 해야 한다.
- GCP e2-micro VM: 위와 같은 설정 작업이 필요하고, 메모리 1GB라 앱과 DB를 한 VM에 같이 둘 수 없다.

### Consequences

- maintainability: OS patch, process 관리, reverse proxy 설정을 직접 하지 않는다.
- scalability: 요청 수에 맞춰 platform이 실행 단위를 늘린다.
- dependency: 실행 환경, 실행 시간·메모리 제한, DB 선택지가 platform에 묶인다.
- 미정: platform, DB, AI 호출 위치. platform을 정하면 이 ADR을 고치지 않고 새 ADR로 기록한다.
