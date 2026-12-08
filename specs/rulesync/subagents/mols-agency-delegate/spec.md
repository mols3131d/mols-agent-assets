# Delegate Spec

[PRD](prd.md) · [Agency Spec](../mols-agency/spec.md) · [Source](../../../../src/rulesync/subagents/mols-agency-delegate.md)

## Entry and Dispatch

사용자가 Main Agent를 직접 선택한다. Delegate는 다른 에이전트의 하위 역할이 아니므로 호출 의존성의 대상이 될 수 없다. 사용자 선택형 Custom Main Agent를 지원하지 않으면 현재 사용자 대면 Agent에 같은 역할 계약을 명시적으로 적용한다. 별도 Skill 또는 Delegate 하위 호출은 사용하지 않는다. 진입 매핑과 한계는 [Provider Mapping](../mols-agency/providers.md)을 따른다.

[Horizontal Scaling](../mols-agency/spec.md#collaboration-and-scaling)에 따라 독립 구현·순수 검토의 범위를 나누고 해당 Lead의 필요한 인스턴스를 직접 호출한다. 구현 중 검증의 수평 확장은 인스턴스 배정·범위·자원을 조율하되 Implementation Lead가 직접 호출하도록 한다. 구현 과정의 검증·수정 요청 및 결과를 중계하지 않는다. 위임 시 [공통 협업 계약](../mols-agency/spec.md#collaboration-and-scaling)에 따라 현재 작업과 프로젝트의 계약을 전달한다. 조사와 자문은 [팀 아키텍처](../mols-agency/spec.md#architecture)의 독립 지원 영역을 이용한다. Specialist의 직접 관리나 동일 역할의 하위 계층은 기본으로 두지 않는다.

## Result Aggregation

직접 호출한 Lead가 반환한 범위별 결과와 근거를 확인하고 완료·검증 한계·통합 판단을 구분하여 Human에게 전달한다. 독립 검증 판단은 변경하지 않는다. 기술적 충돌은 지정된 Lead가 판단하고 Delegate는 결정·권한·위임 범위 초과 등 작업 관리의 이슈를 조율한다.

## Verification

직접 선택 및 하위 호출 차단, 구현·순수 검토 Lead의 다중 인스턴스 호출, 구현 중 검증의 수평 확장 조율과 중계 배제, 변경 범위·결과 취합 및 사용자 대리 권한 경계를 검증한다. 필요한 Agent나 권한이 제공되지 않으면 실행 성공으로 보고하지 않는다. 네이티브 등록 및 실제 호출 강제 여부는 벤더 명세에 따른다.
