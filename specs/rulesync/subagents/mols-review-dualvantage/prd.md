---
description: DualVantage composable review subagent family의 존재 이유, 핵심 요구사항, 우선순위와 비목표를 정의하는 PRD입니다.
---

# DualVantage PRD

## Goal

DualVantage의 목적은 **caller가 소유한 더 큰 workflow 안에서 bounded review capability로 합성되고, 같은 target을 서로 다른 두 failure lens로 독립 검토해 evidence-backed candidate만 caller에게 돌려주는 것**이다.

이 문서는 `src/rulesync/subagents/mols-review-dualvantage*.md` 3개 자산을 관통하는 제품 요구사항과 가치 판단 기준을 소유한다. 아키텍처·설계 제약·변경 기준은 [spec.md](spec.md)가, 개별 실행 계약은 각 subagent 정의가 정본이다.

## Core Requirements

- **Portable composability**: outer workflow, loop, task lifecycle, artifact policy, user-facing response와 mutation을 침범하지 않고 리뷰 단계로만 합성되어야 한다.
- **Caller-owned review policy**: severity, blocking, disposition, completion status를 자체 발명하지 않고 caller가 제공한 정책 의미를 보존해야 한다.
- **Independent dual perspective**: 서로 다른 두 failure lens(evidence-first / challenge-first)가 상호 오염 없이 독립적으로 대상을 검토해야 한다.
- **Evidence-backed signal**: 합의·다수결·finding quota가 아니라 관찰 근거에 기반한 candidate만 돌려주며, zero-finding과 확인 불가(gap)를 정직하게 드러내야 한다.

## Priority

요구사항이 상충할 때 다음 순서를 우선한다.

1. caller ownership과 composability
2. child-owned independent exploration
3. authority-preserving context composition
4. 독립적인 두 failure lens
5. evidence-gated truth
6. caller-owned review policy
7. bounded execution과 termination
8. 실제 가능한 병렬 효율
9. signal density

비용이나 편의를 위해 independence를 없애거나, Lead가 worker exploration을 대신하거나, recall을 위해 evidence gate를 약화하거나, 자체 status/severity/disposition 체계를 만들어 caller의 review policy를 덮어쓰는 것은 개선이 아니다.

## Non-Goals

- outer Run/Loop engine, workflow router, task lifecycle, artifact/report schema 또는 user-facing answer schema 소유
- severity/blocking/disposition/completion policy 발명, implementation·remediation·approval·merge 수행
- exhaustive proof, consensus/majority vote/debate 기반 truth 판정, Root의 third full review, specialist 재호출 refinement loop
- Challenger의 active exploit/reproduction 또는 Verifier의 unrestricted execution
- maintainer-only portability 배경이나 특정 repository/framework 예시의 runtime prompt 유입
