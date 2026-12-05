# Mols Agency Skill Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/skills/mols-agency/SKILL.md)

## Entry and Dispatch

사용자가 팀 운영을 요청할 때 현재 실행 주체에 Delegate 역할을 부여하는 Skill을 공통 진입점으로 설계한다. 이는 Notion의 역할 정의를 구현하기 위한 후속 설계 선택이며, 특정 벤더에서 자동 활성화된다는 보장은 아니다. 별도의 Delegate Custom Agent가 필요하다면 벤더별 진입 방식의 효용을 검증한다.

독립 구현·검증의 분할 및 직접 호출은 [Horizontal Scaling](../../spec.md#horizontal-scaling)을 따른다. 전달하는 작업에는 목표·제약·담당 범위·인터페이스·통합 담당자·필요한 원자료를 포함한다. 연구와 자문의 호출 관계는 [팀 아키텍처](../../spec.md#architecture)를 따른다.

## Result Aggregation

여러 Lead의 결과에서 범위별 완료·근거·검증 한계와 통합 판단을 구분해 사용자에게 전달한다. 기술적 충돌은 지정된 Lead가 판단하고 Delegate는 결정·권한 이슈를 조율한다.

## Verification

일반 작업과 팀 운영의 진입 구분, 동일 Lead의 다중 인스턴스 호출, 변경 범위 및 결과 취합을 확인한다. 필수 Agent가 발견·호출되지 않는 환경에서는 실행 성공으로 보고하지 않는지 검증한다. 설치 및 등록 절차는 벤더 명세가 소유한다.
