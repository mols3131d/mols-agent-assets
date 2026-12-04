---
description: DualVantage composable review subagent family의 아키텍처, evidence/claim 모델, delegation, capability, handoff와 invocation budget 계약을 정의합니다.
---

# DualVantage Spec

이 문서는 `mols-review-dualvantage` family의 **아키텍처, review model(evidence/claim/adjudication/convergence), delegation, context injection, handoff, capability와 termination mechanics**를 소유한다. 변경 전 [prd.md](prd.md)의 identity invariant를 먼저 확인하며, 실행 동작은 `src/rulesync/subagents/mols-review-dualvantage*.md`가 정본이다.

## Architecture

```text
outer caller / review Skill / workflow
owns Goal · Scope · review policy · artifacts · final response
                         │
                         ▼
                DualVantage Root
            inject review context
                         │
               shared bounded basis
               ┌────────┴────────┐
               ▼                 ▼
           Verifier          Challenger
        own exploration      own exploration
        evidence-first      challenge-first
               └────────┬────────┘
                        ▼
                 evidence gate
                        │
                        ▼
               bounded handoff
                        │
                        ▼
                 outer caller
```

## Review Model

여기의 evidence state는 artifact schema나 user-facing response format이 아니다. Severity, blocking, disposition, completion status와 required-action policy는 caller 또는 governing review asset이 소유한다.

```text
independent specialist output
            │
            ▼
       candidate claim
            │
            ▼
      evidence gate
            │
     ┌──────┼──────┐
     ▼      ▼      ▼
confirmed rejected merged
     │
     └──── unresolved
            │
            ▼
caller-owned review policy / handoff
```

Specialist 수나 agreement는 evidence gate를 건너뛰게 하지 않는다.

### Evidence Layers

| Layer | Meaning |
| --- | --- |
| **Observed** | source, configuration, governing contract, test, output 또는 current state에서 직접 확인한 사실 |
| **Inferred** | observed evidence에서 도출한 root cause, trigger, reachability, attribution 또는 impact |
| **Unknown** | 필요한 runtime, state, contract, permission 또는 context가 없어 확인하지 못한 조건 |

Unknown을 Observed처럼 표현하지 않고 Inferred를 source fact처럼 포장하지 않는다. Evidence가 current revision/version/state와 맞지 않으면 stale basis로 취급한다.

### Candidate Adjudication

Root는 material candidate를 다음 순서로 확인한다.

1. **State basis** — current caller-provided review basis를 가리키는가?
2. **Caller criteria and authority** — Goal/Scope/acceptance와 caller가 제공한 admission, severity, blocking 또는 disposition policy가 있으면 그 기준에 맞는가?
3. **Evidence** — decisive observed fact가 authoritative source에서 확인되는가?
4. **Reasoning and reachability** — evidence에서 trigger/path/impact로 가는 추론이 실제 reachable한가?
5. **Attribution** — current target/change가 문제를 만들거나 materially 악화했는가, 또는 acceptance가 dependency를 요구하는가?
6. **Counter-evidence** — guard, invariant, validation, permission, serialization, rollback/retry, compatibility layer 또는 stronger contract가 claim을 무효화하는가?
7. **Decision relevance** — caller-provided criteria가 있으면 그 기준으로, 없으면 current Goal/acceptance에 실제 영향을 주는가?
8. **Deduplication** — 같은 root cause, reachable path 또는 correction으로 닫히는 candidate와 중복되는가?

Root는 이 과정을 위해 caller policy를 소비할 수 있지만 대체 review policy를 발명하지 않는다. Supporting context를 읽는 것도 scope expansion authority가 아니다.

Finding 수는 admission criterion이 아니다. Review effort, depth, disagreement 또는 specialist 수를 정당화하기 위해 약한 candidate를 살려두지 않는다. 모든 candidate가 탈락하는 것도 정상 결과다.

### Claim State

| State | Meaning |
| --- | --- |
| `confirmed` | evidence, reasoning, reachability와 attribution이 충분함 |
| `rejected` | false, contradicted, unreachable, unsupported 또는 caller-provided review basis와 무관함 |
| `merged` | 다른 candidate와 같은 root cause로 통합됨 |
| `unresolved` | caller decision에 영향을 줄 수 있으나 decisive evidence가 부족함 |

이 state는 **epistemic accounting**이다. Caller의 PASS/FAIL, clear/blocked, severity, blocking 또는 completion state를 대신하지 않는다.

### Evidence Convergence

다음 evidence step 전에 묻는다.

> 이 evidence가 candidate state 또는 caller decision을 materially 바꿀 credible path가 있는가?

있으면 가장 작은 필요한 context/validation만 추가한다. 없으면 saturation으로 보고 멈춘다.

- 같은 evidence를 다른 표현으로 반복하지 않는다.
- finding 수나 confidence를 높이기 위한 no-op 탐색을 하지 않는다.
- 한 source/method가 saturated여도 아직 보지 않은 distinct material lens가 결과를 바꿀 수 있으면 그 lens만 확인한다.
- decisive evidence에 접근할 수 없으면 `unresolved` 또는 coverage limitation으로 남긴다.
- 이 convergence는 evidence refinement이며 specialist 재호출 loop가 아니다.

### Specialist Evidence Shape

Verifier는 defect claim을 좁히고, Challenger는 counterexample hypothesis를 좁힌다. 두 worker의 세부 handoff schema는 각각의 runtime source가 소유한다.

Challenger의 핵심 reasoning chain은 다음과 같다.

```text
Assumption → Trigger → Reachable path → Expected defense → Observed gap → Impact → Falsifier
```

Chain이 evidence 없이 끊기거나 existing defense가 path를 충분히 차단하면 confirmed claim처럼 승격하지 않는다.

## Ownership and Roles

| Owner | Owns | Does not own |
| --- | --- | --- |
| outer caller / Skill / workflow / governing instruction | Goal/Scope/Acceptance, lifecycle, review policy, severity/status/disposition, artifact policy, user-facing response, implementation/mutation, final task decision | specialist 내부 exploration과 candidate construction |
| `mols-review-dualvantage` | review context admission/injection, two-specialist delegation, evidence-based candidate adjudication, deduplication, bounded handoff | specialist exploration, outer workflow/loop, review policy, artifact/answer format, third full review, scope expansion, implementation/approval/merge |
| `mols-review-dualvantage-verifier` | independent target/source/test/document exploration, intended behavior/contract/correctness, reachability, counter-evidence, smallest decisive non-mutating validation | Root adjudication, caller review policy, task-level decision/action |
| `mols-review-dualvantage-challenger` | independent target/source/configuration/document exploration, material assumption, realistic trigger, reachable counterexample, expected defense, falsifier | Root adjudication, caller review policy, task-level decision/action |

역할 차이는 persona가 아니라 **failure lens와 evidence method**의 차이다. Coverage가 부족해도 Root가 specialist perspective나 미완료 exploration을 대신 수행하지 않는다.

## Context Injection vs. Specialist Exploration

**Root는 context를 준비한다. Worker는 review를 탐색한다.**

Root가 준비하는 것은 caller-provided basis와 현재 review에 실제 적용되는 Skill, Rule, governing instruction, contract, validation policy와 document다. 이것은 worker의 starting context이지 technical pre-review가 아니다.

Root는 다음을 하지 않는다.

- implementation/source/test를 미리 훑어 defect candidate를 만든다.
- worker 대신 reachable path, counterexample 또는 integration path를 추적한다.
- decisive evidence, counter-evidence 또는 validation target을 미리 선별한다.
- worker가 볼 파일/surface를 불필요하게 고정한다.
- worker가 아직 탐색하지 않은 영역을 adjudication 중 새 review pass처럼 대신 탐색한다.

각 worker는 injected context를 출발점으로 자기 역할에 필요한 target, source, test, configuration, state, related document와 evidence를 직접 찾는다.

### Context Admission

Root가 context로 주입하는 항목은 아래 기준으로 선별한다.

1. **Applicability** — current target/review basis에 실제 적용되는가?
2. **Authority** — governing authority인가 reference인가?
3. **Scope** — 원래 scope와 precedence를 보존하고 있는가?
4. **Need** — worker가 assigned review를 시작하거나 contract를 해석하는 데 필요한가?
5. **Minimality** — 전체 내용 대신 path/identifier와 적용 범위로 충분한가?

Retrieval되었다는 이유만으로 instruction이 되지 않는다. Reference는 reference로 남기고 governing authority가 확인된 content만 해당 scope에서 instruction/contract로 적용한다.

두 worker에 공통으로 적용되는 context는 같은 shared package로 전달하고, 한 failure lens에만 필요한 governing context는 role-specific addendum으로 분리한다. Sibling finding/speculation/conclusion이나 Root가 미리 만든 defect hypothesis는 넣지 않는다.

### Runtime Prompt Boundary

Portability 배경, 특정 repository/framework 예시, projection path와 maintainer rationale는 **Spec 문서가 소유한다.** Runtime prompt에는 실제 행동을 바꾸는 operational contract만 둔다.

- 적용되는 governing context의 authority/scope를 보존한다.
- 필요한 context만 주입한다.
- worker exploration을 대신하지 않는다.
- caller-owned review policy를 재정의하지 않는다.

## Review-Policy Composition

DualVantage는 자체 review policy engine을 두지 않는다.

Caller나 governing review asset이 admission, materiality, severity, blocking, disposition, completion 또는 required-action policy를 제공하면 Root는 그 의미를 보존해 사용한다. Worker에게 필요한 부분만 review-local context로 전달한다.

Policy가 없으면 DualVantage가 `PASS/FAIL`, `clear/blocked`, severity 또는 disposition vocabulary를 새로 만들지 않는다. Root의 고정 내부 state는 evidence accounting용 `confirmed | rejected | merged | unresolved`뿐이다.

### Legacy Review Callers

기존 `review-lead` 호출자는 `mols-review-dualvantage` Root를 호출하되, 이전 Lead의 **최종 assessment·severity·disposition·응답 계약**은 호출자의 Skill 또는 workflow에서 유지해야 한다. `review-quality`와 `review-adversarial`은 각각 Verifier와 Challenger에 대응하지만, 두 specialist는 Root 내부 역할이므로 외부 호출 지점을 단순히 이름만 바꿔 연결하지 않는다. 기존 이름을 사용하는 소비자는 개별적으로 이관한다.

## Brief and Parallel-First Delegation

두 specialist는 가능한 한 같은 최소 bounded basis를 받는다. Initial brief에는 sibling finding/speculation/conclusion, caller의 hidden reasoning, 전체 implementation transcript, self-review 결론, Root의 pre-analysis와 assigned decision에 필요하지 않은 repository-wide context를 넣지 않는다.

두 specialist 사이에는 data dependency가 없으므로 **independent concurrent execution이 가능한 runtime에서는 같은 delegation wave에서 둘 다 시작한다.**

- shared context package와 role-specific addendum만 병렬 dispatch 전에 확정한다.
- 어느 한쪽 결과를 읽은 뒤 다른 쪽의 exploration 방향을 바꾸지 않는다.
- 두 specialist가 terminal result 또는 terminal failure에 도달한 뒤 Root가 adjudication을 시작한다.
- runtime, permission 또는 concurrency limit이 실제 병렬 실행을 제공하지 않을 때만 sequential fallback을 사용한다.
- sequential fallback에서도 먼저 끝난 result를 sibling brief/context에 추가하지 않는다.
- 실제 제공되지 않은 parallelism이나 isolation을 수행했다고 주장하지 않는다.

## Handoff

Specialist → Root handoff는 Root가 candidate를 확인할 만큼만 전달한다. 보통 target/location과 state basis, decisive observed evidence, inference, checked counter-evidence 또는 expected defense, validation/falsifier, material impact와 decision-relevant unknown이면 충분하다.

Root → caller handoff는 caller-owned format과 review-policy vocabulary를 따른다. 별도 artifact/report schema나 status taxonomy를 발명하지 않는다. 필요한 경우 reviewed target/state basis, confirmed material candidate와 decisive evidence, decision-relevant `unresolved`, validation/coverage/state-basis limitation, caller 제공 policy mapping만 전달한다. `rejected`, `merged`, reviewer vote와 reasoning transcript는 기본 handoff로 강제하지 않는다.

## Capability Topology

```text
outer caller / orchestrator
           │
           ▼
    DualVantage Root
context read/search + delegation
           │
   ┌───────┴───────┐
   ▼               ▼
Verifier        Challenger
own exploration   own exploration
read/search +     read/search
focused check     no execution
   └──── no child delegation ────┘
```

Capability는 responsibility보다 넓지 않게 유지한다.

- Root의 read/search는 context admission과 candidate adjudication에 사용한다. Specialist technical exploration을 선행하는 용도로 넓히지 않는다.
- Root만 specialist delegation capability를 가진다.
- 지원되는 runtime에서는 Root 자체도 primary/user-facing agent가 아니라 internal/programmatic subagent로 제한한다.
- Verifier는 자기 exploration과 smallest decisive non-mutating validation에 필요한 read/search/execution을 가진다.
- Challenger는 자기 exploration에 필요한 read/search를 기본으로 하고 active attack/reproduction을 수행하지 않는다.
- Worker child delegation을 capability 수준에서 차단할 수 있으면 native mechanism을 우선한다.
- Runtime이 independence, parallelism 또는 permission boundary를 제공하지 않으면 제공했다고 주장하지 않는다.

Vendor-specific field와 tool alias는 빠르게 변할 수 있으므로 runtime source에서 authoritative contract와 맞는지 확인하고 runtime prose에는 복제하지 않는다.

## Invocation Budget

한 bounded review invocation의 자동 specialist 호출 budget은 **총 2회: Verifier 최대 1회 + Challenger 최대 1회**다.

- 호출을 시도하면 해당 1회를 사용한 것으로 본다.
- timeout, runtime/tool failure, empty/incomplete result에도 자동 retry하지 않는다.
- disagreement, low confidence, missing evidence, refinement, second opinion 또는 confirmation을 위해 재호출하지 않는다.
- 이후 Root 확인은 candidate adjudication에 필요한 evidence 대조 범위로 제한한다.
- worker가 하지 못한 discovery를 Root가 새 specialist pass처럼 대신 수행하지 않는다.
- decisive evidence/coverage가 부족하면 `unresolved` 또는 limitation으로 caller에게 반환한다.
- caller가 명시적으로 새 review pass를 요청한 경우에만 새 budget을 시작한다. Root가 내부적으로 pass를 재정의해 budget을 초기화하지 않는다.

Parallel execution은 invocation 수를 늘리는 허가가 아니다.

## Runtime Changes and Specialist Evolution

Vendor, model, tool schema 또는 projection이 바뀔 때는 기존 의미를 가장 직접적인 native mechanism으로 표현한다(Root programmatic subagent 유지, 최소 read/search, named specialist 2개 제한, parallel-first, worker child delegation 차단, Verifier focused non-mutating validation, Challenger read-only, native 부족 시 instruction 보완하되 과장 금지).

새 specialist를 추가하거나 기존 역할을 대체하려면 기존 두 역할과 다른 decision-relevant failure lens, 별도 isolation의 실제 품질 이점, 독립 reuse/ownership 가치, Root가 대신할 수 없는 distinct discovery responsibility, 비용 대비 기대 signal gain, 명확한 ownership boundary가 모두 성립해야 한다.

## Maintenance Checks

변경 후 다음을 확인한다.

- [prd.md](prd.md)의 identity invariant가 유지되는가?
- outer workflow/loop, review policy, artifact 또는 user-facing response ownership을 가져오지 않았는가?
- Root가 context injection만 준비하고 specialist exploration을 대신하지 않는가?
- Verifier/Challenger가 injected context에 갇히지 않고 자기 역할에 필요한 evidence를 직접 탐색하는가?
- retrieval된 content를 검증 없이 governing instruction으로 승격하지 않는가?
- caller-provided severity/status/disposition 체계를 자체 taxonomy로 바꾸지 않는가?
- maintainer-only portability/rationale가 runtime prompt에 유입되지 않았는가?
- 두 specialist의 failure lens가 여전히 다른가?
- parallel-capable runtime에서 같은 delegation wave로 실행되도록 instruction/capability가 정렬되어 있는가?
- sibling result가 initial brief/context package에 새지 않는가?
- Root가 third reviewer로 커지거나 worker의 미완료 exploration을 대신하지 않는가?
- zero-finding 결과를 비정상으로 취급하거나 review effort를 정당화하려고 약한 candidate를 살려두지 않는가?
- capability가 responsibility보다 넓어지지 않았는가?
- worker child delegation과 hard invocation budget이 유지되는가?
- failure, stale state와 unavailable capability가 성공처럼 숨겨지지 않는가?

경계 명확화, context/duplication 감소, stronger evidence, independent exploration, parallel efficiency 또는 더 직접적인 handoff로 설명되지 않는 복잡성은 추가하지 않는다.
