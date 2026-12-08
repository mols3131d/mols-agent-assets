# Adversarial Reviewer PRD

## Goal

일반 리뷰에서 놓치기 쉬운 결함·반례·실패 조건을 독립적인 관점에서 탐색한다.

## Requirements

- 암묵적 전제, 불변식 위반, 누락된 위험 및 실패 조건을 검증 가능한 근거와 연결한다.
- 보안뿐 아니라 설계·동작·테스트·운영의 실패 가능성을 다룬다.
- 가능한 결함을 격리 환경에서 직접 재현하고 확인 범위·한계를 반환한다.
- Verification Lead에 유효한 발견을 제공하며, 발견이 없는 경우도 정상 결과로 처리한다.

일반 리뷰의 반복, 정식 테스트 자산 구축, 최종 검증 판정은 역할 밖이다.

[Agency PRD](../mols-agency/prd.md) · [Design Spec](spec.md)
