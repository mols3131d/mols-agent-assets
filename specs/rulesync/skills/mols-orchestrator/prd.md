# Mols Orchestrator PRD

## Goal

기존 Delegate–Lead 에이전트 자산을 실제 작업에 활용하고, 프로바이더 네이티브 위임 및 ADE의 독립 세션 기능을 같은 역할 계약으로 사용할 수 있게 한다. 전문 에이전트 호출 횟수 자체가 아니라 작업에 적합한 실행 경계, 결과의 품질, 컨텍스트 재사용 및 총 실행 비용을 최적화한다.

## Requirements

- 기존 에이전트의 이름·역할·권한·모델 설정을 재정의하지 않는다. 등록된 역할 또는 해당 정의를 적용한 세션을 사용한다.
- 사용자 선택에 따른 Delegate Mode와 Implementation Mode를 지원한다. 구현 중 검증·수정은 담당 Lead가 직접 협업하며 불필요한 중계 계층을 추가하지 않는다.
- 역할을 L1 Delegate, L2 Implementation Lead, L3 Verification·Research·Advisory Lead, L4 보조 역할로 구분한다. Level은 위임 계층만 나타내며 호출 권한은 명시된 관계를 따른다. Delegate는 Human만, Implementation Lead는 Human·Delegate만 독립 세션으로 호출한다. Implementation Assistant·Adversarial Reviewer·Antithesis는 각 담당 Lead만 네이티브 Subagent로 호출한다. Verification·Research·Advisory Lead는 Human·Delegate가 호출할 때 독립 세션, Implementation Lead가 호출할 때 네이티브 Subagent로 실행한다.
- 독립 세션은 별도 컨텍스트·식별자·상태 조회·후속 요청을 지원해야 한다. 네이티브 위임은 호출자의 프로바이더 기능을 사용한다. 필요한 실행 형태가 지원되지 않으면 다른 형태로 대체하지 않고 제약을 알린다.
- 네이티브 프로바이더·IDE, Paseo, Orca의 기능과 현재 실행 컨텍스트에 따라 실행 경로를 선택한다. 하나의 작업에 중복 오케스트레이션을 적용하지 않는다.
- 이 스킬의 소비자는 L1–L3다. 자체 역할 정의만으로 충분한 작업은 스킬을 로드하지 않는다. `SKILL.md`는 협업에 필요한 L1–L3 역할 요약, 호출 경계, 인계 계약과 로드 조건만 소유한다. 상세 역할 지침은 `roles/`에서 자신의 역할만 읽는다. L4의 구체적 이름과 호출 조건은 담당 Lead의 파일이 소유하며 L4에는 이 스킬을 전달하지 않는다.
- RPI는 L2의 기술 작업 수행 또는 L1의 단계 간 조율에 필요한 선택적 workflow로 `workflows/rpi.md`에 둔다. L3에는 현재 맡은 단계의 질문·산출물·판정 기준만 전달한다. 근거 충족 여부, 계획과 독립 검토, 구현 증거, 검토 판정 및 원인별 후속 작업을 하나의 작업 식별자로 연결한다. 필요한 단계만 실행하며 별도 역할·세션·산출물 형식을 강제하지 않는다.
- 실행 방식은 현재 세션의 소속 환경과 구별한다. 독립 세션을 실제로 조율할 때만 `references/independent.md`, 네이티브 Subagent를 호출·재개할 때만 `references/native.md`를 읽는다. ADE별 레퍼런스는 Independent 분기가 확정된 뒤 해당 환경만 로드한다. ADE 스킬·MCP 등 제공 도구의 사용법과 공식 문서 링크를 복제하지 않는다.
- 권한, 독립 판단, 변경 소유권과 결과 책임을 보존한다. 지원하지 않는 기능은 명확히 보고하며 권한 확대나 가상의 위임 성공으로 보완하지 않는다.

## Non-Goals

- 새로운 Main Agent 또는 에이전트 역할 추가, 기존 역할 정의 개편
- 모든 작업의 위임·병렬화·리뷰 강제
- 런타임별 CLI·MCP 명세 복제, 프로파일 설치, 실행 서버·상태 저장소·스케줄러 구현
- 전문 구현·검증·조사·자문 방법론 또는 결과 템플릿 소유

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| 단일 변경 | 선택된 Implementation Lead가 직접 수행한다. 불필요한 RPI·다른 역할 파일을 읽지 않는다. |
| 역할별 로딩 | 현재 L1–L3의 상세 조율 지침만 로드한다. L4에는 스킬을 로드하지 않으며 호출자의 상세 맥락도 전달하지 않는다. |
| RPI | 기존 근거와 계획을 재사용하고, 계획 검토 및 구현 증거를 추적한다. 검토 결과는 근거·계획·구현의 문제에 따라 해당 단계로 돌아가거나 별도 후속 작업으로 분리한다. |
| 복수 독립 구현 | Delegate가 Implementation Lead 세션별 소유권과 범위를 조율한다. |
| 구현 중 검증 | Implementation Lead가 Verification Lead를 네이티브 Subagent로 호출한다. 수정 후 재검증은 지원되는 네이티브 후속 호출로 수행한다. |
| 순수 검토 | Human 또는 Delegate가 Verification Lead를 독립 세션으로 호출한다. |
| 제한된 보조 구현 | 비동기 병렬화의 실익이 있을 때만 Implementation Assistant를 활용한다. 동기 실행만 가능하면 직접 수행한다. |
| 연구·자문 | Human·Delegate의 요청은 독립 세션, Implementation Lead의 요청은 네이티브 Subagent로 처리한다. |
| 호출 경계 | 상위 Level이라는 이유로 하위 역할의 호출 권한을 확대하거나 인접 Level을 강제하지 않는다. 표에 없는 호출 및 실행 형태의 임의 대체를 허용하지 않는다. |
| ADE 내부 Native 위임 | 프로바이더 네이티브 Subagent를 사용하고 ADE 독립 세션으로 대체하지 않는다. |
| 복수 런타임 설치 | 역할과 호출자로 실행 방식을 먼저 결정한다. Independent 실행을 실제로 조율하는 경우에만 환경별 레퍼런스를 읽는다. |
| 그 외 순수 네이티브 | Independent·Native의 해당 실행 계약과 노출된 도구를 사용하며 ADE 레퍼런스는 읽지 않는다. |
| 실행 형태 미지원 | 독립 세션이 필요한 역할을 일회성 Subagent로, 네이티브 역할을 ADE 세션으로 대체하지 않고 제약을 보고한다. |
| 역할·권한 매핑 실패 | 다른 런타임으로 제한을 우회하거나 이름만 같은 범용 에이전트를 사용하지 않는다. |
| 재요청·실패 | 적합한 독립 세션이나 지원되는 네이티브 후속 호출을 재사용하고 중복 실행 및 근거 없는 완료 보고를 방지한다. |

## Context Loading Scenarios

다음은 스킬을 활용할 때의 로드 계약이다. 경로는 스킬 루트 기준이며, 활성화된 경우 `SKILL.md`와 자신의 `roles/<role>.md`를 공통으로 읽는다. 표의 추가 로드 대상 외에는 해당 작업에 필요한 전문 자산·런타임 도구만 사용한다.

| Scenario | Role context | Additional context |
| --- | --- | --- |
| L1 단순 행정, L2 단독 구현, L3 자체 역할만으로 완료 | 스킬 미로드 | 없음 |
| L1이 Paseo에서 L2·L3 독립 세션을 시작하거나 조율 | `roles/delegate.md` | `references/independent.md`, `references/paseo.md` |
| L1이 Orca에서 독립 세션을 조율 | `roles/delegate.md` | `references/independent.md`, `references/orca.md` |
| L1이 순수 네이티브 환경에서 독립 세션을 조율 | `roles/delegate.md` | `references/independent.md` |
| L1이 RPI 작업을 단순 위임 | `roles/delegate.md` | 해당 독립 실행 분기만; RPI 요구를 L2에 전달 |
| L1이 여러 RPI 작업의 단계 전환을 조율 | `roles/delegate.md` | 해당 독립 실행 분기, `workflows/rpi.md` |
| L2가 Paseo·Orca·네이티브에서 L3 또는 L4를 호출 | `roles/implementer.md` | `references/native.md`; ADE 레퍼런스 제외 |
| L2가 RPI를 수행하고 필요한 조사·검토를 위임 | `roles/implementer.md` | `workflows/rpi.md`, 호출 시 `references/native.md` |
| L3가 독립 세션 또는 Native로 조사·검토·자문 인계 수신 | 해당 L3 역할 파일 | 없음; 위임된 질문·원자료·판정 기준만 수신 |
| L3 Verification·Advisory Lead가 추가 반증을 호출 | 해당 L3 역할 파일 | `references/native.md`; 중첩 호출 여부 확인 |
| L4가 보조 작업 수신 | 스킬 미로드 | 기존 에이전트 정의와 위임 맥락 |

수신자의 실행 환경이 독립 세션이라고 해서 독립 실행 레퍼런스를 읽거나, 네이티브 Subagent라는 이유로 Native 호출 레퍼런스를 읽지 않는다. 같은 세션에서 다음 실행 분기가 열릴 때 필요한 컨텍스트만 추가한다.

## Validation

- 자산 구조와 frontmatter는 기존 저장소 검증을 따른다.
- 실제 런타임 호환성은 설치된 버전에서 위 시나리오를 실행하여 검증한다. 특히 Lead 세션 재사용·직접 협업·권한 보존·동시 작업은 문서 또는 프롬프트만으로 보장된 것으로 간주하지 않는다.
