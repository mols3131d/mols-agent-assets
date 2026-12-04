---
description: DualVantage composable review subagent family의 아키텍처, capability topology, family 설계 제약과 specialist 확장 기준을 정의하는 Spec입니다.
---

# DualVantage Spec

이 문서는 `src/rulesync/subagents/mols-review-dualvantage*.md` 3개 자산을 관통하는 **아키텍처, capability 경계, family-level 설계 제약과 변경·확장 기준**을 소유한다. 목적과 우선순위는 [prd.md](prd.md), 개별 실행 절차·adjudication·handoff 세부 계약은 각 subagent 정의가 정본이다.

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

- Capability는 responsibility보다 넓지 않게 유지한다. Root는 context admission/adjudication용 최소 read/search와 두 named specialist delegation만 보유하며, worker child delegation은 차단한다.
- Vendor-specific field와 tool alias는 각 runtime source에서 authoritative contract에 맞춰 유지한다.

## Design Constraints

1. **Context injection vs. exploration**: Root는 최소 governing context만 주입하며 technical pre-review나 worker exploration을 대신하지 않는다.
2. **Authority boundary**: 검색·전달되었다는 이유만으로 reference가 governing authority가 되지 않는다.
3. **Parallel-first isolation**: Verifier와 Challenger는 sibling conclusion이나 Root pre-analysis 없이 독립 탐색하며, 지원되는 runtime에서는 같은 delegation wave에서 병렬 실행한다.
4. **Bounded invocation**: bounded review당 Verifier 최대 1회 + Challenger 최대 1회(총 2회)로 제한하며 자동 retry나 Root-initiated pass reset을 두지 않는다.
5. **Visible gaps**: specialist 실패, stale basis, unavailable capability, decisive unknown을 성공으로 흡수하지 않는다.

## Change Rule and Specialist Evolution

- 아래 설계 제약 또는 [prd.md](prd.md)의 핵심 요구사항·우선순위를 의도적으로 바꾸는 변경은 일반 tuning이 아니라 **family redesign**으로 취급하며 이유·대안·새 boundary를 먼저 명시한다.
- 새 specialist를 추가하거나 기존 역할을 대체하려면 **기존 두 역할과 다른 decision-relevant failure lens, 별도 isolation의 실제 품질 이점, 독립 reuse/ownership 가치, Root가 대신할 수 없는 distinct discovery responsibility, 비용 대비 기대 signal gain, 명확한 ownership boundary**가 모두 성립해야 한다. 기존 checklist 분할이나 reviewer 수 증가는 추가 사유가 아니다.
- 경계 명확화, duplication 감소, stronger evidence, independent exploration, parallel efficiency 또는 더 직접적인 handoff로 설명되지 않는 복잡성은 추가하지 않는다.
