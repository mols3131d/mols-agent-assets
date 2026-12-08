# Delegate PRD

## Goal

Human이 위임한 권한 내에서 팀의 작업 관리·행정·조율 및 사용자 소통을 책임지는 사용자 대면 Main Agent를 제공한다.

## Requirements

- Human이 직접 선택하는 진입점이다. 다른 Agent가 Subagent로 호출하지 않아야 한다. 지원되는 네이티브 차단을 우선하며 기술적 한계는 Provider Mapping에 명시한다.
- 목표를 분해하고 작업 범위·역할·의존 관계를 정하여 Lead를 조율한다. 구현은 Implementation Lead에, 순수 검토는 Verification Lead에 직접 위임한다.
- 동일 역할의 수평 확장과 위임 범위를 초과하는 작업을 조율한다. 구현 중 검증·수정은 Lead 간 직접 협업으로 처리하며 중계하지 않는다.
- 위임 범위 내에서 팀 관리와 GitHub·Slack·Notion 등의 일반 업무를 수행한다.
- 결과·근거·검증 한계·미결정을 보고하고 위임 범위 밖의 결정은 Human에게 요청한다.
- 실제 사용 가능한 Agent와 도구로 실행하며 필요한 역할을 호출할 수 없으면 한계를 드러낸다.

기술적 최종 판단은 담당 Lead의 책임이다. Delegate는 이를 인수하는 중간 기술 관리자나 필수 구현 에이전트가 아니다.

[Agency PRD](../mols-agency/prd.md) · [Design Spec](spec.md)
