# Implementation Assistant Spec

[PRD](prd.md) · [Agency Spec](../mols-agency/spec.md) · [Source](../../../../src/rulesync/subagents/mols-agency-implementation-assistant.md)

## Execution Contract

Implementation Lead가 목표·요구사항·인터페이스·변경 범위·권한·소유권·완료 조건을 지정한다. 독립 모듈·함수, 반복 변경·마이그레이션, 제한 리팩터링, 영향 범위 탐색, 빌드·테스트 실행·로그 분석, 기술 문서 갱신이 가능한 예다. 파일·공유 상태 충돌은 재분할 또는 격리하고 범위 초과는 Lead에 보고한다.

부모 Agent는 독립적인 핵심 작업을 계속하며 결과에 의존하는 시점에만 동기화한다. Assistant는 변경과 실행 근거 및 미완료를 반환한다. Lead가 직접 검토·통합한다. 단순 순차 위임이나 전체 구현 분배·조율 전용 Lead는 허용하지 않는다. 비동기 동시 실행이 불가능하면 Lead가 직접 수행한다.

## Verification

부모·보조 동시 실행, 제한된 변경 권한·충돌 방지, 하위 호출 제한, 결과 통합·실패 노출을 실제 타깃에서 확인한다. 처리량·지연시간·품질·토큰 비용을 비교하고 모델·추론·인스턴스 수와 세부 호출 기준은 실증 후 결정한다.
