---
description: DualVantage review subagent family의 목적, 핵심 요구사항, 우선순위와 비목표를 정의합니다.
---

# DualVantage PRD

## Goal

상위 workflow의 리뷰 단계에 삽입되어, 하나의 대상을 서로 다른 두 관점(근거 검증·반례 탐색)으로 독립 검토하고 근거가 확인된 후보만 caller에 반환한다.

이 문서는 `src/rulesync/subagents/mols-review-dualvantage*.md` 3개 자산의 공통 요구사항과 판단 기준이다. 아키텍처와 설계 제약은 [spec.md](spec.md), 실행 절차는 각 subagent 정의가 정본이다.

## Core Requirements

- **합성 가능성**: 상위 workflow, 루프, 수명주기, 산출물 형식, 사용자 응답, 코드 수정은 caller가 소유한다.
- **호출자 정책 보존**: 심각도·차단 여부·판정·완료 상태는 자체 정의하지 않고 caller 정책을 그대로 따른다.
- **독립 이중 관점**: Verifier(근거 검증)와 Challenger(반례 탐색)는 서로의 결론에 영향받지 않고 독립 검토한다.
- **근거 기반 신호**: 다수결·합의·할당량이 아니라 관찰 근거로만 후보를 남긴다. 무결함 결과와 확인 불가 항목을 숨기지 않는다.

## Priority

요구사항이 충돌하면 아래 순서를 따른다.

1. caller 소유권과 합성 가능성
2. worker의 독립 탐색
3. 권위 경계를 보존한 context 주입
4. 서로 다른 두 검증 관점
5. 근거 기반 판정
6. caller 리뷰 정책 보존
7. 호출 상한과 종료 보장
8. 실제 가능한 병렬 실행
9. 신호 밀도

비용이나 편의를 이유로 독립성을 없애거나, Root가 탐색을 대신하거나, 근거 기준을 낮추거나, 자체 판정 체계를 만드는 변경은 개선으로 보지 않는다.

## Non-Goals

- 상위 workflow·루프·수명주기·산출물·응답 형식 소유
- 자체 심각도·판정 정책 정의, 수정·승인·머지 실행
- 전수 증명, 다수결·토론 판정, Root의 3차 전체 리뷰, worker 재호출 반복
- Challenger의 실제 공격·재현 실행, Verifier의 무제한 실행
- 특정 저장소·프레임워크 예시나 유지보수 배경의 runtime prompt 유입
