# Mols Agency Skill Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/skills/mols-agency/SKILL.md)

## Activation

네이티브 Delegate Main Agent가 없는 환경에서는 사용자가 팀 운영을 요청할 때 현재 Main Agent에 Delegate 역할을 부여하는 Skill을 진입점으로 사용한다. Main Agent를 직접 선택할 수 있는 환경에서는 필요한 재사용 지침만 제공한다. 별도 Delegate 인스턴스를 호출하지 않는다.

작업 관리와 위임·결과 취합의 설계는 [Delegate Spec](../../subagents/mols-agency-delegate/spec.md)이 소유한다. 역할 지침의 중복 작성 대신 공통 지침을 한 곳에서 관리하는 구현을 검토한다. Skill은 벤더의 Agent 등록·권한 계약을 대체하지 않는다.

## Verification

일반 작업과 팀 운영의 활성화 구분, 사용자 대면 역할 유지 및 네이티브 Main Agent와 Skill의 중복 실행 방지를 확인한다. 설치 및 등록 절차는 벤더 명세가 소유한다.
