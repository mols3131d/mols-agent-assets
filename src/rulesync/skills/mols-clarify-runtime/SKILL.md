---
name: mols-clarify-runtime
description: >-
  Reconstruct runtime paths, decisions, state changes, external actions, or failures.
  Start with existing evidence from code or tests. Use the smallest safe scenario
  if needed. Keep instrumentation for future runs only for explicit requests
  or recurring needs within the authorized edit scope. Preserve observable behavior and
  consumer contracts. Excludes defect debugging, correctness review, test design,
  monitoring, telemetry platform design, profiling, and feature implementation.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
---

# Mols Clarify Runtime

**한 번의 실행에서 복원할 질문 하나를 고르고 기존 runtime evidence부터 확인한다.** 조사만 요청받았다면 소스를 수정하지 않는다. 사용자가 이후 실행에도 남길 정보를 명시적으로 요청했거나 같은 질문에 반복해서 답할 필요가 확인되면, 허용된 편집 범위 안에서만 최소한의 변경을 검토한다.

코드의 정적 의미, 구조 또는 caller contract를 읽는 것 자체가 주된 병목이면 이 Skill의 범위가 아니다. Defect 판단도 review/debugging 책임이다. 이 Skill은 기존 소스 코드와 테스트 코드가 실제로 어떻게 실행되는지 관찰하고, 실행 경로·결정·상태 변화·외부 작업·실패 원인을 복원하는 데 집중한다.

## Arguments

```yaml
target: auto
scope: auto
evidence: auto
validation: auto
```

| Argument | `auto` 동작 |
| --- | --- |
| `--target <value\|auto>` | 요청이나 실행 경계에서 runtime 이해 대상을 식별한다. |
| `--scope <value,...\|auto>` | target과 직접 관련된 entrypoint, caller, runtime surface와 test까지만 포함한다. |
| `--evidence <value\|auto>` | 기존 runtime evidence를 먼저 사용하고, 필요하면 future execution에 유지할 가장 작은 evidence 변경을 선택한다. |
| `--validation <command\|auto\|none>` | behavior 보존과 evidence 유효성을 확인할 가장 작은 기존 validation을 선택한다. |

명시된 argument를 우선한다. 실행 의미나 책임 경계가 불명확하면 추측으로 instrumentation을 확대하지 않는다.

## Workflow

1. 적용되는 project instructions와 target, entrypoint/caller, 관련 test, 기존 result·exception·artifact·metadata·history·log·trace 등 현재 runtime evidence를 읽어 실행 경계를 복원한다.
2. 먼저 문제를 분류한다. 주된 병목이 runtime understanding이 아니면 instrumentation하지 않고 해당 책임으로 넘긴다. 경계가 애매하면 [Diagnosis](references/diagnosis.md)를 따른다.
3. **복원 질문 하나**를 정한다: 어떤 경로를 탔거나 타지 않았는가, 왜 결정됐는가, 어떤 input/context가 영향을 줬는가, 무엇이 바뀌거나 만들어졌는가, 무엇이 실패했는가, 어떤 실행·attempt와 연결되는가.
4. **Observe before instrument.** 먼저 현재 revision과 질문에 적용되는 existing result·exception·state/artifact·framework history·trace/coverage 등 이미 남아 있는 evidence를 사용한다. Gap이 남고 실제 execution이 필요할 때만 현재 권한과 safety boundary 안에서 가장 작은 기존 test, command 또는 request를 실행한다. 관찰 목적만으로 destructive·externally consequential execution 권한을 새로 가정하지 않는다. 세부 선택은 [Observation](references/observation.md)을 따른다.
5. 임시 probe를 포함해 소스를 수정하기 전에 작업 범위와 workspace가 해당 편집을 허용하는지 확인한다. 조사만 요청받았다면 소스 편집 없는 관찰로 한정하고 결과와 한계를 보고한다.
6. 사용자가 유지할 evidence를 명시적으로 요청했거나 반복 필요성이 확인됐을 때만 [Evidence](references/evidence.md)로 넘어간다. 기존 evidence가 요청을 충족하거나 편집 권한이 없으면 수정하지 않고 결과와 한계를 보고한다.
7. 변경이 필요하고 허용된 경우 실제 생성·가용성·durability·completeness를 확인해 책임이 있는 지점만 수정한다. 추가보다 재사용·보강·이동·병합·제거를 먼저 고려한다. 실행 간 연결은 [Correlation](references/correlation.md)을 따른다.
8. 변경했다면 가능한 경우 같은 좁은 executable scenario로 observable behavior와 기존 contract가 보존되고, 변경 후 남은 evidence만으로 복원 질문에 답할 수 있는지 다시 확인한다. 불필요한 field·event를 제거하고 질문이 해소되면 중단한다.

넓은 audit에서 여러 공백을 발견해도 실제 변경은 복원 질문 하나씩 같은 절차로 처리한다. 실행할 수 없으면 관찰하지 않은 사실을 추측하지 말고 가능한 static evidence와 limitation을 명시한다.

## Progressive Disclosure

현재 판단에 필요한 reference만 읽는다.

| Need | Reference |
| --- | --- |
| 복원 질문, 문제 형태, 우선순위 또는 책임 경계 진단 | [Diagnosis](references/diagnosis.md) |
| 기존 evidence와 필요할 때의 code/test 실행으로 현재 behavior를 관찰 | [Observation](references/observation.md) |
| result, exception, artifact/metadata, history, log 등 future runtime evidence의 owner와 viability 선택 | [Evidence](references/evidence.md) |
| retry, async, batch, cross-process 실행의 operation·attempt·causal relation | [Correlation](references/correlation.md) |
| 좋은 log event, context, level, 중복과 noise 판단 | [Logging](references/logging.md) |
| behavior와 contract 보존, evidence 검증 | [Validation](references/validation.md) |

언어·framework·runtime별 구현 방식은 해당 project convention과 현재 authoritative documentation을 따른다. 이 Skill은 특정 test runner, debugger, coverage tool, logging library, telemetry stack 또는 framework artifact schema를 범용 contract로 고정하지 않는다.

## Boundaries

- runtime clarification 명목으로 domain behavior, public contract, acceptance criteria 또는 architecture를 변경하지 않는다.
- **실행을 관찰하는 것과 correctness를 판단하는 것을 구분한다.** 기존 test를 scenario로 실행할 수 있지만 새 test 설계, defect 판정과 수정은 testing 또는 review/debugging 책임이다.
- observation은 별도 실행 권한을 부여하지 않는다. destructive, irreversible 또는 externally consequential action은 현재 authority와 safety gate를 그대로 따른다.
- logging이나 future runtime evidence 추가를 기본 해법으로 가정하지 않는다. 기존 evidence와 실행 관찰, 정리·이동·병합·제거가 더 작은 해법이면 그것을 사용한다.
- 한 test/run에서 관찰한 behavior를 다른 input, environment 또는 concurrency 조건으로 일반화하지 않는다.
- 모든 함수 entry/exit, branch, 상태를 기록하지 않는다.
- 같은 사건을 여러 계층이나 surface에 반복 기록하지 않는다.
- secret, credential, 불필요한 raw payload 또는 대용량 데이터를 남기지 않는다.
- clarification만을 위해 새로운 debugger, coverage, logging, tracing, metrics framework나 dependency를 도입하지 않는다.
- 지속적인 상태 감시, alert, SLO와 aggregate health는 monitoring/observability 책임이며 per-execution reconstruction과 혼합하지 않는다.
- 실행하지 않은 validation이나 runtime observation을 수행했다고 보고하지 않는다.
