---
description: DualVantage composable review subagent family의 존재 이유, 우선순위, identity invariant, 아키텍처·capability topology와 specialist 확장 기준을 정의합니다.
---

# DualVantage PRD

DualVantage의 목표는 **caller가 소유한 더 큰 workflow 안에서 bounded review capability로 합성되고, 같은 target을 서로 다른 두 failure lens로 독립 검토해 evidence-backed candidate만 caller에게 돌려주는 것**이다.

이 문서는 `src/rulesync/subagents/mols-review-dualvantage*.md` 3개 자산을 관통하는 최상위 설계 기준이다. 개별 실행 절차·adjudication 단계·handoff 세부 계약은 각 subagent 정의가 정본이며, 여기서는 여러 자산에 걸친 정체성과 변경 경계만 유지한다. 아래 identity invariant를 의도적으로 바꾸는 변경은 일반 tuning이 아니라 **family redesign**으로 취급한다.

## Priority

상충할 때 다음 순서를 우선한다.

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

## Identity Invariants

1. **Subagent, not engine** — outer workflow, loop, task lifecycle, Goal/Scope/Acceptance, artifact policy, user-facing response와 mutation은 caller가 소유한다.
2. **Caller owns review policy** — severity, blocking, disposition, completion status를 자체 발명하지 않으며 caller가 제공한 의미를 보존한다.
3. **Lead injects context, not exploration** — Root는 최소 governing context만 주입하며 technical pre-review나 worker exploration을 대신하지 않는다.
4. **Context does not become authority by retrieval** — 검색·전달되었다는 이유만으로 reference가 governing authority가 되지 않는다.
5. **Two distinct, independent vantages** — Verifier(evidence-first)와 Challenger(challenge-first)는 sibling conclusion이나 Root pre-analysis 없이 독립 탐색하며, 지원되는 runtime에서는 parallel-first로 실행한다.
6. **Evidence-gated candidate, not proof** — specialist output은 falsifiable candidate claim이며, agreement·vote·finding quota로 승격하지 않는다. zero-finding은 정상 결과다.
7. **Bounded invocation & visible gaps** — bounded review당 Verifier 최대 1회 + Challenger 최대 1회(총 2회)로 제한하며 자동 retry나 third full review를 하지 않는다. failure·stale basis·decisive unknown은 그대로 노출한다.

## Non-Goals

- outer Run/Loop engine, workflow router, task lifecycle, artifact/report schema 또는 user-facing answer schema 소유
- severity/blocking/disposition/completion policy 발명, implementation·remediation·approval·merge 수행
- exhaustive proof, consensus/majority vote/debate 기반 truth 판정, Root의 third full review, specialist 재호출 refinement loop
- Challenger의 active exploit/reproduction 또는 Verifier의 unrestricted execution
- maintainer-only portability 배경이나 특정 repository/framework 예시의 runtime prompt 유입

## Architecture and Capability Topology

```text
outer caller / review Skill / workflow
owns Goal · Scope · review policy · artifacts · final response
                         │
                         ▼
                DualVantage Root
         context read/search + delegation
                         │
               shared bounded basis
               ┌─────────┴─────────┐
               ▼                   ▼
           Verifier            Challenger
        own exploration      own exploration
        read/search +        read/search
        focused check        no execution
               └─ no child delegation ─┘
                         │
                         ▼
             evidence gate → bounded handoff
```

- Capability는 responsibility보다 넓지 않게 유지한다(Root는 context admission/adjudication용 최소 read/search + 두 named specialist delegation만 보유; worker child delegation 차단).
- Vendor-specific field와 tool alias는 각 runtime source에서 authoritative contract에 맞춰 유지한다.

## Change Rule and Specialist Evolution

- 변경 전 **identity invariant 보존 여부**를 먼저 판단한다. invariant를 바꿔야 하면 이유·대안·새 boundary를 설계 결정으로 명시한다.
- 새 specialist를 추가하거나 기존 역할을 대체하려면 **기존 두 역할과 다른 decision-relevant failure lens, 별도 isolation의 실제 품질 이점, 독립 reuse/ownership 가치, Root가 대신할 수 없는 distinct discovery responsibility, 비용 대비 기대 signal gain, 명확한 ownership boundary**가 모두 성립해야 한다. 기존 checklist 분할이나 reviewer 수 증가는 추가 사유가 아니다.
- 경계 명확화, duplication 감소, stronger evidence, independent exploration, parallel efficiency 또는 더 직접적인 handoff로 설명되지 않는 복잡성은 추가하지 않는다.
