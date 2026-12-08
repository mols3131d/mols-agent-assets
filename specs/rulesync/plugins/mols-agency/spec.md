# Mols Agency Spec

[Plugin PRD](prd.md) · [Source](../../../../src/rulesync/plugins/mols-agency)

## Architecture

```mermaid
flowchart TB
    H[Human] -->|권한 위임| D[Delegate]
    subgraph Team["지시 · 수행 계층"]
        D -->|"구현 작업 · 0..*"| IL[Implementation Lead]
        D -->|"순수 검토 · 0..*"| VL[Verification Lead]
        IL -->|"검증 요청"| VL
        VL -->|"결함 수정 요청"| IL
        IL -.-> TE[Test Engineer]
        VL -.-> AR[Adversarial Reviewer]
    end
    subgraph Support["독립 호출 영역"]
        RL[Research Lead] -.-> AN[Analyst]
        AL[Advisory Lead] -.-> AT[Antithesis]
    end
```

실선은 권한·작업 위임 및 Lead 간 직접 협업, 점선은 선택적 specialist 호출이다. 결함 수정 요청은 기존 Implementation Lead로의 handoff이며 새 하위 Agent 호출을 뜻하지 않는다. `0..*`는 호출하지 않거나 필요에 따라 복수 인스턴스를 호출할 수 있음을 뜻한다. 모든 Lead의 실제 인스턴스 수는 작업에 따라 결정한다. Delegate 아래는 담당 업무를 직접 주도·수행하는 Lead를 기본으로 하되, 작업 특성과 자원 효율이 정당화하면 Coordinator 등 다른 유형도 허용한다.

- 사용자 대면 진입 및 조율: [Delegate](subagents/mols-agency-delegate/spec.md)는 Human이 직접 선택하는 Main Agent이며 하위 Agent의 호출 대상이 아니다. [Mols Agency Skill](skills/mols-agency/spec.md)은 재사용 지침 및 네이티브 Main Agent를 제공할 수 없는 환경의 진입을 지원한다.
- 지시·수행 계층: [Implementation Lead](subagents/mols-agency-implementation-lead/spec.md), [Verification Lead](subagents/mols-agency-verification-lead/spec.md). Delegate는 구현 작업과 순수 검토 작업을 각각 위임한다. 구현 중 검증·수정은 두 Lead가 직접 협업한다. 각 Lead의 specialist 및 협업 계약은 해당 명세에서 연결한다.
- 독립 지원 영역: [Research Lead](subagents/mols-agency-research-lead/spec.md)는 상위 에이전트가 필요에 따라 호출할 수 있다. [Advisory Lead](subagents/mols-agency-advisory-lead/spec.md)는 Human·Delegate·Implementation Lead·Verification Lead의 자문을 받는다.
- [Overview Rule](rules/overview/spec.md)은 공통 운영 지침을 런타임에 적용하기 위한 후보 자산이다. 필요성과 적용 범위는 해당 명세에서 결정한다.

| 실행 조건 | 설계 방식 |
| --- | --- |
| 일반 업무 | Lead 직접 수행 |
| 구현 중 검증·수정 | Implementation Lead와 Verification Lead의 직접 협업 |
| 동일 역할의 독립 작업 | Delegate의 수평 확장 |
| 별도 실행 목적·판단 컨텍스트 | 선택적 Subagent |
| 전문 지식·방법론 재사용 | Skill |

## Horizontal Scaling

동일 역할의 수평 확장은 Delegate가 담당한다. 구현 또는 순수 검토 작업은 Delegate가 해당 Lead 인스턴스를 직접 호출한다. 구현 중 검증의 수평 확장이 필요하면 Delegate가 인스턴스 배정·범위·자원을 조율하고 Implementation Lead가 배정된 Verification Lead를 직접 호출한다. 동일 업무의 수평 확장만을 위해 중간 Coordinator나 동일 역할의 하위 계층을 추가하지 않는다.

작업 범위·의존 관계·인터페이스 계약·통합 책임을 호출 시 명확히 한다. 구현 작업은 변경 범위와 소유권을, 검증 작업은 검토 범위를 분할하여 누락·중복을 방지한다. 결과 취합은 직접 호출한 주체가 담당하며 독립 검증 판단을 변경하지 않는다. 범위 간 기술적 정합성 및 통합 판단은 지정된 Lead가 담당하고, 통합 검증은 지정된 Verification Lead가 담당한다. 독립 자문이 필요하면 Advisory Lead를 이용한다.

Lead와 specialist 등 서로 다른 역할의 작업도 독립적이면 병렬 실행할 수 있다. 확장의 비용 판단은 [Plugin PRD의 Priority](prd.md#priority)를 따르며 세부 임계값은 실증 후 결정한다.

## Collaboration Contract

위임자는 작업 목표·대상·범위, 적용할 요구사항·제약·권한, 관련 원자료, 완료 조건과 기대 산출물·다음 책임자를 필요한 만큼 전달한다. 대상의 상태에 의존하는 작업에는 revision 또는 관찰 상태를 포함한다. 독립 판단에 불필요한 전체 대화·상위 평가·추론은 전달하지 않는다. 개별 역할의 handoff 차이는 해당 Spec이 소유한다.

수행자는 위임 범위에서 직접 처리하고 결과·근거·실제 변경 및 미확인 사항을 호출자에게 반환한다. 호출자는 결과의 유효성을 확인하고 통합 책임을 유지한다. 권한 부족이나 미완료를 성공으로 대체하지 않는다. 기존 Lead 세션은 판단 독립성을 해치지 않는 범위에서 가능한 한 재사용하고 재개 시 관련 상태의 최신성을 확인한다. 구현 중 검증·수정은 Delegate의 중계 없이 직접 handoff한다. 수정 요청은 기존 호출자에게 반환하고 해당 호출을 마친 뒤 필요한 세션을 재개하여 무한 재귀·순환 대기를 방지한다. 위임 범위 초과 및 추가 자원 조율이 필요하면 직접 호출자에게 조율 사유와 미완료 상태를 반환하고 Delegate가 결정한 범위에서 재개한다. 고정된 handoff 양식·작업 단계·재시도 횟수는 요구하지 않는다.

## Context and Permissions

**실증 능력과 산출물 변경 권한은 별개다.** 모든 역할은 가용한 권한 내에서 다음을 수행할 수 있어야 한다.

- 파일 조회·검색, 프로젝트가 제공하는 기존 명령·도구·검증 실행.
- 허용된 격리 공간에서 임시 스크립트·실험 코드 작성·실행 및 로그·결과 생성·수정.
- 실험 결과와 관찰 사실, 재현 가능성 및 검증 한계 분석.

실험 공간과 명령의 실제 위치·사용 방식은 대상 프로젝트가 정한다. `.tmp/`, `.local/`, `scripts/`, `tools/`는 가능한 예시이며 필수 경로나 새로운 디렉토리 생성 요구사항이 아니다.

정식 산출물 변경은 개별 자산 PRD의 책임, 실제 위임 범위와 프로젝트·런타임이 허용하는 권한을 모두 충족해야 한다. 그 외 역할은 추적 중인 파일을 변경하지 않는다. Delegate의 작업 관리·행정 권한은 [Delegate PRD](subagents/mols-agency-delegate/prd.md)가 소유하며, 외부 업무 도구의 사용 권한을 저장소 파일의 수정 권한으로 확대하지 않는다. 기존 스크립트·도구의 이용은 그 자체의 수정 허가가 아니며, 다른 작업자의 임시 파일 및 로컬 상태도 보호한다. 보호 대상 변경을 수반하는 실험은 별도 격리와 권한이 필요하다. 상위 권한 및 프로젝트 정책을 우회하지 않는다.

호출 가능 여부, 도구 접근, 작업공간 격리, 권한 제한은 지원되는 네이티브 메커니즘으로 우선 강제한다. 구체적인 설정과 검증은 벤더 및 대상 프로젝트의 책임이다. 자연어는 기술적으로 강제할 수 없는 역할·판단·협업 경계를 표현하며 보안 격리를 대신하지 않는다. 직접 편집·셸·MCP 등 모든 변경 경로를 고려하고, 필요한 제한을 강제할 수 없는 경우 그 한계를 드러낸다. 위임으로 상위 권한을 확대하지 않는다.

## Packaging

플러그인 루트 자체를 Rulesync 입력 루트로 사용한다. 별도의 입력 계층을 두지 않고 공통 자산에서 벤더별 컴포넌트를 생성한다. 범용 `src/rulesync/` 자산은 계약이 맞는 것만 선택적으로 재사용하며 무관한 자산 전체를 포함하지 않는다. 선택적 재사용의 구체 메커니즘은 요구가 확정된 뒤 결정한다.

패키징 및 네이티브 런타임 차이는 [Antigravity Spec](antigravity/spec.md)과 [Codex Spec](codex/spec.md)이 소유한다.

## Behavioral Ownership

| Owner | 소유하는 계약 |
| --- | --- |
| Agent | 역할·책임, 호출·위임 경계, handoff·결과, 역할별 권한·종료 |
| Skill | 작업에 따라 선택하는 재사용 가능한 전문 지식·방법론 |
| Rule | 적용 범위가 정해진 공통 지침·불변 조건 |
| Task | 목표·대상·이번 작업의 범위·수용 기준·기대 산출물 |
| Repository / Project | 개발 규약·경로·기술 스택·명령·검증 게이트·승인 정책 |
| Runtime | 실제 지원하는 호출·도구·권한·격리의 강제 방식 |

Agent 정의의 `description`은 호출·읽기·선택 전에 필요한 용도, 적용·제외 조건과 인접 역할과의 차이를 소유한다. 본문은 선택 이후의 수행·권한·협업·결과·종료 계약을 소유하며 선택 설명을 반복하지 않는다. 상위 Agent는 하위 Agent의 description을 활용하고 필요한 handoff 계약만 정의한다.

범용 Agent 정의에는 작성 저장소의 관례, 프로젝트별 작업 절차, 구체 명령 또는 분야별 검증 방법을 복제하지 않는다. 이미 해당 owner가 있는 지침은 제거하고 필요한 경우에만 정본을 참조한다. 적용 가능한 Skill은 작업에 맞게 사용하되 실제 배포 의존성이 아닌 Skill의 존재를 전제하지 않는다. 결정 가능한 제한은 지원되는 metadata·권한·검증으로 표현하고 자연어 중복을 최소화한다.

## Maintenance Contract

| 정본 | 변경 판단 기준 |
| --- | --- |
| Plugin PRD | 전체 목적·공통 요구사항·우선순위 |
| Plugin Spec | 공통 아키텍처·역할 간 관계·공통 권한 및 실행 계약 |
| Asset PRD | 해당 Rule·Skill·Agent의 고유 목적·요구사항·범위 |
| Asset Spec | 요구사항을 실현하는 고유 설계·근거·인터페이스·검증 기준 |
| Vendor Spec | 벤더별 변환·런타임 제약·권한 강제 방식 및 차이 |
| Source | 실행 지침·Frontmatter·설정의 실제 구현 |
| Tests | 검증 구현과 실행 가능한 증거 |

같은 범위의 의미는 정본 한 곳에서 변경한다. 하위 문서는 상위 계약을 참조하고 역할 고유의 차이만 추가한다. 설정값·파일 목록을 명세에 복제하지 않으며, 일시적인 구현 진행 상태는 PR과 Git 이력에서 확인한다.

PRD는 자산의 목적과 요구사항을 복원할 수 있는 기준점이다. 구현 튜닝이나 리팩터링에 맞춰 PRD를 자동으로 갱신하지 않는다. 요구사항 자체를 바꾸는 경우에만 의도·근거와 영향 범위를 확인하여 해당 PRD를 변경한다. 요구사항을 실현하는 설계를 변경할 때는 해당 Spec과 검증을 검토하고, 단순 구현 수정은 src에서 처리한다. 구현과 명세의 충돌은 현 구현이 정답이라는 증거가 아니다.

## Verification

Delegate의 Main Agent 진입과 하위 호출 차단, 직접 수행·선택적 위임·수평 확장, Lead 간 직접 검증·수정·재검증과 순환 대기 방지, 호출 주체별 결과 취합과 독립 검증 판단 보존, 책임 및 컨텍스트 격리, 증거 확인 능력과 정식 산출물 보호가 실제로 충족되는지 확인한다. 모델·추론 자원 배분과 위임·병렬화 기준은 비용·결과 품질을 비교하여 확정한다. 벤더별 강제 여부와 지원 한계는 각각의 명세에 따라 검증한다.

## Provenance

Notion의 'Delegate–Lead 에이전트 팀 구조'(2026-12-06 UTC 수정본)에서 팀 요구사항·설계를 이주하고 이후 합의된 실증 권한과 멀티 벤더 계약을 반영했다. Rule·Skill의 구현 경계와 벤더별 명세는 Notion 원문 자체가 아니라 후속 설계에서 도출했다. pstack의 위임 계약과 실제 증거 확인 원칙을 참고하되 해당 워크플로우나 프로젝트 정책을 이식하지 않는다. Notion 원본은 설계의 출처로 보존하고, 저장소의 유지보수 계약은 위 정본 경계에 따라 관리한다. 미확정 결정과 설계 가설은 해당 계약을 소유하는 문서에 둔다.
