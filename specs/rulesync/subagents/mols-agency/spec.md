# Mols Agency Spec

[PRD](prd.md) · [Provider Mapping](providers.md) · [Notion design](https://app.notion.com/p/42d13d7e58b98187b1cef9d7459e3b6f)

## Architecture

```mermaid
flowchart TB
    H[Human] -->|Delegate Mode| D[Delegate]
    H -->|Implementation Mode| IL[Implementation Lead]
    D -->|구현 0..*| IL
    D -->|순수 검토 0..*| VL[Verification Lead]
    IL -->|독립 검증 요청| VL
    VL -->|기존 호출자로 수정 요청 반환| IL
    IL -.-> IA[Implementation Assistant]
    IL -.-> TE[Test Engineer]
    VL -.-> AR[Adversarial Reviewer]
    subgraph Support[Independent Leads]
        RL[Research Lead] -.-> AN[Analyst]
        AL[Advisory Lead] -.-> AT[Antithesis]
    end
    H -.->|직접 소통| VL
    H -.->|직접 연구| RL
    H -.->|직접 자문| AL
```

Lead는 담당 작업을 직접 수행하고 Delegate는 조율·확장한다. 인간 조직의 모방이 아니라 컨텍스트 격리·재사용, 병렬 처리량·지연시간, 권한과 모델·추론 자원을 최적화한다. Delegate 아래는 Lead가 기본이며 작업·비용이 정당화하면 다른 유형도 허용한다. 모든 역할을 항상 호출하지 않는다.

| 역할 | 논리적 Main Agent | Human 직접 소통 | 명세 |
| --- | --- | --- | --- |
| Delegate | Yes | Yes | [Delegate](../mols-agency-delegate/spec.md) |
| Implementation Lead | Yes | Yes | [Implementation Lead](../mols-agency-implementation-lead/spec.md) |
| Verification Lead | No | Yes | [Verification Lead](../mols-agency-verification-lead/spec.md) |
| Research Lead | No | Yes | [Research Lead](../mols-agency-research-lead/spec.md) |
| Advisory Lead | No | Yes | [Advisory Lead](../mols-agency-advisory-lead/spec.md) |

Human은 Delegate Mode 또는 단일 Implementation Lead를 Main Agent로 하는 Implementation Mode를 선택한다. Implementation Mode에는 Delegate가 없고 동일 Implementation Lead를 하위 호출하지 않는다. 복수 구현 책임이 필요하면 Human과 Delegate Mode 전환을 결정한다.

Research·Advisory Lead는 계층 밖에 있고 Human·Delegate·다른 Lead가 직접 호출할 수 있다. 상호 호출도 목적에 맞으면 허용하되 재귀·순환 대기를 방지한다. Verification Lead는 수행 계층의 검증 책임을 유지하며 Human과 직접 대화할 수 있다. 직접 대화는 논리적 Main Agent 자격과 별개다. 네이티브 등록/선택이 결합되는 경우의 차이는 [Provider Mapping](providers.md)이 소유하며 팀 작업 관리 권한을 확대하지 않는다.

## Collaboration and Scaling

| 작업 | 조율 | 호출·결과 취합 |
| --- | --- | --- |
| Delegate Mode · 구현 | Delegate | Delegate → Implementation Lead |
| Delegate Mode · 순수 검토 | Delegate | Delegate → Verification Lead |
| Delegate Mode · 구현 중 검증 | Delegate (확장 시 배정·범위·자원) | Implementation Lead → Verification Lead |
| Implementation Mode · 구현 중 검증 | Main Agent인 Implementation Lead | Implementation Lead → Verification Lead |

수평 확장은 독립 Lead의 책임 범위를 분할한다. 구현 범위의 변경 소유권과 검토 범위를 분리하고 인터페이스·의존성·통합 책임을 명확히 한다. 지정 Lead가 기술 정합성·통합을 판단하고 지정 Verification Lead가 통합 검증을 담당한다. 호출자는 결과를 취합하되 독립 판단을 변경하지 않는다. 필요시 Advisory Lead에 통합 판단을 자문한다. 중간 Coordinator나 동일 역할 하위 계층을 추가하지 않는다.

보조 위임은 단일 Implementation Lead가 직접 수행하는 동안 독립적인 제한 작업을 병렬화한다. [Implementation Assistant](../mols-agency-implementation-assistant/spec.md)는 핵심 설계·판단·통합을 인수하지 않는다. 동시 작업이 불가능하거나 비용이 효용을 상회하면 직접 수행한다. 독립적인 다른 역할도 병렬 실행할 수 있다. 전문 지식만 필요한 경우 기존 Skill을 사용하고 별도 Agent를 만들지 않는다.

위임은 목표·대상·revision/상태·범위·요구사항·제약·권한·원자료·완료 조건·기대 결과·다음 책임자를 필요한 만큼 전달한다. 독립 판단에 불필요한 전체 대화·평가·추론은 제외한다. 수행자는 결과·실제 변경·근거·미완료를 반환하고 호출자는 결과를 확인·통합한다. 책임은 위임되지 않는다.

기존 세션은 독립성을 해치지 않는 범위에서 재사용하고 재개 시 최신 상태를 확인한다. 활성 호출 체인의 조상을 다시 호출하거나 서로 완료를 기다리지 않는다. 필요한 결과를 얻을 수 없다면 쟁점과 한계를 직접 호출자에게 반환한다. 검증·수정은 Lead 간 직접 협업하며 Delegate는 중계하지 않는다. 수정 요청은 기존 호출자에게 반환해 현재 호출을 끝낸 뒤 재검증한다. 위임 범위 초과나 추가 자원은 직접 호출자에게 사유·미완료 상태를 반환하고 Delegate Mode의 Delegate 또는 Implementation Mode의 Human이 결정한 범위에서 재개한다. 고정 횟수·양식·재시도는 강제하지 않는다.

## Capabilities and Ownership

실증 능력과 정식 산출물 변경 권한을 구분한다. 모든 역할은 권한 내에서 기존 도구·명령·검증과 허용된 격리 공간의 임시 스크립트·실험·로그를 사용할 수 있어야 한다. 제품 코드·정식 테스트·문서 변경은 역할과 실제 위임 범위, 프로젝트·런타임 권한을 모두 충족해야 한다. 행정 권한을 저장소 수정에 확대하지 않으며 보호 파일·다른 작업자의 상태·권한을 침범하지 않는다. 명령·직접 편집·MCP 등 모든 경로를 고려한다. 실험 경로와 승인 정책은 프로젝트가 소유한다.

Source의 Frontmatter가 지원되는 호출·도구·모델·실행 설정을 소유한다. description은 호출 전 용도·적용·제외 조건, 본문은 기술적으로 표현되지 않는 수행·handoff·책임·종료·권한 경계만 소유한다. 네이티브 metadata가 있어도 실제 제약을 강제하지 못하면 필요한 행동 계약을 유지하고 한계를 문서화한다. 생성기 통과, 런타임 강제, 행동 품질은 별개의 검증이다.

Task는 목표·범위·수용 기준·산출물, Repository/Project는 개발 규약·명령·검증 게이트·경로·승인, Runtime은 호출·도구·권한·격리의 강제 방식을 소유한다. Skill은 재사용 전문 지식·방법론, Rule은 적용 범위가 있는 공통 불변 조건을 소유한다. 별도 plugin·manifest·Rule·Skill을 만들지 않는다. 기존 자산·프로젝트 지침을 암묵적 배포 의존성으로 삼지 않는다.

## Maintenance and Verification

공통 PRD는 요구사항과 우선순위, 공통 Spec은 아키텍처와 협업·권한 계약, 역할 PRD/Spec은 고유 요구와 설계, [Provider Mapping](providers.md)은 변환·지원 한계, Source는 실행 지침과 설정, Tests는 실제 검증을 소유한다. 요구 변경은 PRD, 설계 변경은 Spec, 단순 구현은 Source에 반영하며 현 구현을 요구의 정본으로 간주하지 않는다. 실제 사용에서 드러난 문제가 특정 역할의 행동이면 해당 Source와 필요한 역할 명세만, 특정 벤더의 제약이면 해당 Frontmatter와 Provider Mapping만 변경한다. 공통 계약은 실제 역할 간 책임이 바뀔 때만 갱신한다. 추측만으로 새 계층·프로파일·공통 추상화를 도입하지 않는다.

검증: 5개 타깃의 생성·발견과 네이티브 파일 parse, 역할별 진입·호출·하위 위임 제한, 직접 검증·수정·재검증, 수평 확장, 비동기 부모·보조 동시 실행, 권한·컨텍스트 격리 및 보호 파일, 실패·미완료 처리. 세부 선택 기준·모델·추론·세션 구성은 비용과 품질을 비교해 결정한다.

Notion 'Delegate–Lead 에이전트 팀 구조'의 2026-12-08 UTC 수정본과 PR #361의 선별 흡수한 검증·반증 계약을 기준으로 한다. 기존 범용 자산을 변경하거나 복제하지 않는다.
