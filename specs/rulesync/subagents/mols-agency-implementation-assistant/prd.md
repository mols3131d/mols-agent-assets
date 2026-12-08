# Implementation Assistant PRD

## Goal

Implementation Lead의 직접 수행과 책임을 유지하면서 독립적으로 분리 가능한 보조 작업을 비동기 병렬화한다.

## Requirements

- 부모가 자체 작업을 계속할 수 있고 추가 비용보다 효용이 클 때만 위임한다.
- 인터페이스·변경 소유권·권한·완료 조건이 명확한 제한된 보조 구현·실행을 수행한다.
- 명시적으로 위임된 제품 코드·관련 문서 변경, 코드 탐색·빌드·테스트 실행·로그 분석을 지원한다.
- 실제 변경·검증 근거·미확인 사항을 반환하고 핵심 기술 판단·통합은 Implementation Lead에 남긴다.

전체 구현 책임, 독립 테스트 설계·정식 테스트 자산 책임, 독립 품질 검증 및 하위 위임은 역할 밖이다.

[Agency PRD](../mols-agency/prd.md) · [Design Spec](spec.md)
