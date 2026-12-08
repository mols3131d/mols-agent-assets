# Mols Agency PRD

## Goal

Human이 위임한 권한 내에서 Delegate가 작업을 조율하고 Lead가 담당 업무를 직접 수행하는 Agent 팀을 제공한다. 인간 조직 구조의 모방보다 에이전트의 실행 조건과 결과 품질을 최적화한다.

## Core Requirements

- Context Isolation: 독립 판단이 필요한 업무는 판단 컨텍스트를 분리한다.
- Context Efficiency: 기존 판단 컨텍스트를 재사용하고 불필요한 호출·전달·추론·조율 비용을 줄인다.
- Entry: Delegate 또는 단일 Implementation Lead를 논리적 Main Agent로 사용한다. Research·Verification·Advisory Lead는 담당 업무를 Human과 직접 소통할 수 있지만 팀 Main Agent가 아니다.
- Auxiliary Delegation: 부모 Agent가 자체 업무를 계속할 수 있는 비동기 병렬 실행에서만 Implementation Assistant를 선택적으로 호출한다. 독립 구현 책임의 확장과 구분한다.
- Native Controls: 지원되는 Frontmatter와 네이티브 설정으로 호출·도구·모델·권한을 우선 표현한다. 지원하지 않거나 변환이 안전하지 않은 경계는 최소 행동 계약과 검증 한계로 남긴다.
- Collaboration: 구현 중 독립 검증·결함 수정·재검증은 Implementation Lead와 Verification Lead가 직접 협업하며 Delegate는 중계하지 않는다.
- Parallelism: 독립적인 업무는 분할하여 동일 역할의 Lead를 수평 확장할 수 있어야 한다.
- Permissions: 정식 산출물 변경 권한을 역할·위임 범위에 맞게 제한하되 모든 역할의 실증 능력을 보존한다. 가능한 제한은 네이티브 메커니즘으로 강제하고, 표현할 수 없는 행동 계약은 자연어로 명시한다.
- Model & Reasoning: 난이도와 판단 실패 비용에 맞게 모델·추론 자원을 배분한다.
- Accountability: Human의 권한 위임 범위를 보존한다. 하위 작업을 위임하더라도 Lead의 담당 결과 책임은 유지되며, 독립 자문은 요청자의 의사결정 권한을 인수하지 않는다.
- Evidence: 검증 가능한 근거를 판단에 사용하고 확인하지 못한 사항과 한계를 구분한다.
- Portability: Codex·Antigravity·Copilot에서 동일한 논리적 팀을 제공하는 것을 목표로 하며, 런타임의 네이티브 계약 및 지원 한계를 존중한다. Agent는 역할·협업·권한을 소유하고, 방법론·프로젝트 정책·작업별 요구사항은 해당 owner에 남긴다.

## Priority

권한·책임과 근거의 타당성을 우선한다. 일반 업무는 직접 수행하고, 판단 컨텍스트나 실행 목적을 분리할 필요가 있을 때 위임을 검토한다. 추가 위임·병렬화·추론은 결과 품질 개선의 기대 효용이 추가 비용을 정당화할 때만 선택한다.

## Non-Goals

- 모든 작업에 동일한 조직·고정된 인원·모든 역할의 호출을 강제하는 것.
- 동일 역할의 단순 분할을 위해 중간 관리 계층을 추가하거나, 재사용 가능한 전문 지식만을 이유로 별도 Agent를 만드는 것.
- 벤더의 네이티브 실행 능력을 중복 구현하는 자체 Agent 실행 엔진이나 기능 차이를 메우기 위한 복잡한 우회 계층.

초기에는 단순한 네이티브 매핑과 필수 행동 계약으로 실제 사용 가능한 기준선을 마련한다. 알려진 한계를 명시하고 Dogfooding에서 관찰한 문제를 작은 변경으로 개선한다. 미확정 최적화나 모든 벤더의 기능 동등성을 초기 사용의 전제로 삼지 않는다.

구체적인 팀 구조와 자산별 명세는 [Agency Spec](spec.md)을 따른다.
