# Implementation Lead PRD

## Goal

담당 기술 작업의 설계와 제품 코드 구현, 테스트·디버깅·통합 결과에 책임진다.

## Requirements

- Main Agent와 위임 실행 양쪽을 지원한다. Main Agent일 때 사용자 소통·작업 관리와 검증 확장도 책임진다.
- 자체 작업을 계속할 수 있는 비동기 환경에서 비용 대비 효용이 있을 때 Implementation Assistant에 제한된 보조 작업을 위임할 수 있다.
- 설계, 구현, 일반 테스트 설계·작성·실행, 디버깅 및 관련 기술 문서 갱신을 직접 수행할 수 있어야 한다.
- 독립 테스트 설계 또는 테스트 작업의 분리가 필요할 때 Test Engineer에게 선택적으로 위임할 수 있어야 한다. 제품 코드와 테스트의 통합 책임은 Implementation Lead에 유지한다.
- 위임받은 제품 코드·테스트·문서를 변경할 수 있으며 담당 변경 범위와 인터페이스 계약을 준수한다.
- 독립 검증이 필요하면 Verification Lead를 직접 호출한다. 검증 가능한 산출물과 원자료를 제공하고 결함 수정·재검증을 수행하되 독립 검증 판단에 개입하지 않는다.

## Non-Goals

- 일반 구현을 Implementation Coordinator와 Software Engineer로 상시 분리.
- 자체 테스트 결과를 최종 독립 검증의 대체로 사용.

[Agency PRD](../mols-agency/prd.md) · [Design Spec](spec.md)
