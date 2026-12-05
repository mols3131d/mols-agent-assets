# Mols Agency Spec

이 문서는 `src/rulesync/plugins/mols-agency/`의 플러그인 전체 아키텍처와 공통 실행·권한 계약을 정의한다. 요구사항은 [prd.md](prd.md), 역할별 계약은 아래 자산 명세, 런타임별 차이는 벤더 명세가 소유한다. 실제 실행 지침과 설정값은 src가 정본이다.

## Architecture

```mermaid
flowchart TB
    H[Human] -->|권한 위임| D[Delegate]
    subgraph Team["지시 · 수행 계층"]
        D -->|"작업 지시 · 0..*"| IL[Implementation Lead]
        D -->|"작업 지시 · 0..*"| VL[Verification Lead]
        IL -.-> TE[Test Engineer]
        VL -.-> AR[Adversarial Reviewer]
    end
    subgraph Support["독립 호출 영역"]
        RL[Research Lead] -.-> AN[Analyst]
        AL[Advisory Lead] -.-> AT[Antithesis]
    end
```

실선은 권한·작업 위임, 점선은 선택적 specialist 호출이다. Research Lead와 Advisory Lead는 지시·수행 계층에 속하지 않는다. 각 Lead는 필요에 따라 호출되는 역할이며 실제 인스턴스 수는 고정하지 않는다. Lead 유형을 기본으로 하되 작업 특성과 자원 효율상 필요한 경우 Coordinator 등 다른 유형도 허용한다.

| 실행 조건 | 해결 방식 |
| --- | --- |
| 일반 작업 | Lead 직접 수행 |
| 동일 역할의 병렬화 | Delegate의 수평 확장 |
| 독립 판단 또는 다른 실행 목적 | 선택적 Subagent |
| 재사용 가능한 전문 지식·방법론 | Skill |

## Agent Contracts

| 자산 | 책임 |
| --- | --- |
| [Overview Rule](rules/overview/spec.md) | 공통 운영 지침의 적용 경계 |
| [Mols Agency Skill](skills/mols-agency/spec.md) | Delegate의 사용자 대면 진입 및 조율 |
| [Implementation Lead](subagents/mols-agency-implementation-lead/spec.md) | 설계·구현·테스트·디버깅 |
| [Verification Lead](subagents/mols-agency-verification-lead/spec.md) | 독립 리뷰·QA·품질 검증 |
| [Research Lead](subagents/mols-agency-research-lead/spec.md) | 조사·실증·근거 확보 |
| [Advisory Lead](subagents/mols-agency-advisory-lead/spec.md) | 분석·자문·의사결정 지원 |
| [Test Engineer](subagents/mols-agency-test-engineer/spec.md) | 독립 테스트 설계 및 선택적 정식 테스트 구현 |
| [Adversarial Reviewer](subagents/mols-agency-adversarial-reviewer/spec.md) | 결함·반례·실패 조건 및 재현 근거 탐색 |
| [Analyst](subagents/mols-agency-analyst/spec.md) | 연구 결과의 분석·해석·평가 |
| [Antithesis](subagents/mols-agency-antithesis/spec.md) | 초기 판단의 선택적 반증 |

모든 Lead는 담당 결과에 책임을 유지한다. Delegate는 역할별 결과를 취합하되 기술적 통합 판단을 지정 Lead에게 맡긴다. Research Lead는 상위 에이전트가 독립 호출할 수 있다. Advisory Lead는 Human, Delegate, Implementation Lead, Verification Lead의 직접 자문을 받는다. 자문은 승인·지시가 아니다.

## Horizontal Scaling

```mermaid
flowchart LR
    D[Delegate] --> I1[Implementation Lead A]
    D --> I2[Implementation Lead B]
    D --> V1[Verification Lead A]
    D --> V2[Verification Lead B]
```

Delegate가 동일 역할의 복수 인스턴스를 직접 호출한다. 일반 작업 분할만을 위한 하위 에이전트는 두지 않는다. 작업 범위·의존 관계·인터페이스 계약·통합 책임을 명시한다. 구현은 변경 범위와 소유권을 분리하고 검증은 누락과 불필요한 중복을 방지한다. 범위 간 정합성 및 통합 판단은 지정 Lead가 담당하고 필요한 경우 Advisory Lead에게 자문한다. 서로 다른 역할도 작업이 독립적이면 병렬 실행할 수 있다. 확장 기준은 기대 효용과 컨텍스트 중복·조율·통합 비용의 비교다.

## Context and Permissions

작업 목표, 요구사항, 제약, 인터페이스 및 필요한 원자료를 제공하고 독립 판단에 불필요한 상위 추론·자기 평가는 기본 제외한다. 역할별 구체적인 전달 기준은 해당 자산 명세에 둔다.

실증 능력과 정식 산출물 변경 권한을 분리한다. 모든 역할은 가용한 런타임·도구·권한 안에서 파일 조회, 검색, 기존 scripts/tools 및 테스트·빌드·린트 실행, 격리된 임시 스크립트 작성·실행, 로그·실험 결과 분석이 가능해야 한다.

| 역할 | 정식 산출물 변경 범위 |
| --- | --- |
| Implementation Lead | 위임받은 제품 코드·테스트·관련 문서 |
| Test Engineer | 명시적으로 위임받은 정식 테스트 자산 |
| Verification Lead, Adversarial Reviewer, Research Lead, Advisory Lead, Analyst, Antithesis | 기본적으로 변경하지 않음 |

실험은 저장소가 허용한 격리 공간(예: .tmp/ 또는 .local/의 작업 전용 하위 경로)에서 수행한다. 기존 scripts/ 및 tools/ 사용은 그 파일 자체의 수정 허가가 아니다. 상위 권한·프로젝트 정책을 준수하고 다른 작업자의 파일·상태를 보호한다. 제품 코드, 테스트, 설정 등 보호 대상의 변경이 필요한 실험은 별도의 격리 및 권한을 요구한다.

도구 허용 목록과 행동 계약은 경로 단위 권한 강제를 대신하지 않는다. 셸을 통한 우회·부수 효과, MCP 접근 및 상속 범위를 런타임에서 검증해야 한다. 명세에는 보장해야 하는 계약을 정의하고 검증되지 않은 강제를 보장된 기능처럼 기록하지 않는다.

## Packaging and Maintenance

공통 작성 원본은 `src/rulesync/plugins/mols-agency/`이다. Rulesync 입력 루트는 플러그인 루트 자체이며, 별도의 .rulesync/ 계층을 요구하지 않는다. 기존 src/rulesync/의 범용 자산은 실행 계약이 맞을 때 선택적으로 재사용한다. 플러그인과 무관한 자산의 일괄 포함, 프롬프트 복제, 생성 가능한 벤더 컴포넌트의 이중 관리를 피한다.

| 벤더 | 명세 |
| --- | --- |
| Antigravity | [Antigravity Spec](antigravity/spec.md) |
| Codex | [Codex Spec](codex/spec.md) |

공통 명세에는 벤더별 구현 값을 반복하지 않는다. Plugin PRD는 전체 목적과 우선순위, 이 문서는 공통 구조와 제약을 소유한다. Rule·Skill·Subagent의 고유 요구사항과 Non-goals는 각 자산의 prd.md, 역할별 설계·행동 계약과 검증 조건은 같은 디렉토리의 spec.md에 둔다. 벤더 명세는 구현 차이만 다루며 별도 PRD를 두지 않는다. src는 실제 실행 지침·설정, tests는 검증 구현을 소유한다. 실행 계약 변경 시 관련 명세와 검증을 함께 검토한다.

## Verification and Open Decisions

- 직접 수행·선택적 위임·수평 확장이 구분되는지, 역할 간 책임 및 컨텍스트가 보존되는지 확인한다.
- 모델 등급·추론 강도, 위임·병렬화의 세부 임계값은 비용 및 결과 품질 비교 후 확정한다.
- 정식 산출물 변경 제한, 임시 실증 허용, 벤더별 호출·병렬 실행·설치·권한을 실제 런타임에서 검증한다.
- Advisory Lead 세션 방식과 비대칭 정반합의 품질·비용 가설은 [Advisory Lead Spec](subagents/mols-agency-advisory-lead/spec.md)에 남긴다.
- 현재는 초기 메타데이터 및 설계 명세 단계이며 배포 및 런타임 검증을 완료한 상태가 아니다.

## Provenance

Notion의 'Delegate–Lead 에이전트 팀 구조'(2026-12-05 UTC 수정본)의 여섯 섹션을 PRD, 공통 및 역할별 명세로 분배했다. Rule·Skill 경계와 벤더별 명세는 기존 플러그인 설계 및 후속 합의에서 도출한 초기 구현 명세다. 원문의 미확정 사항은 그대로 유지한다.
