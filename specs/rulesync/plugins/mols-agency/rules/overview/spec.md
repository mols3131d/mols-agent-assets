# Overview Rule Spec

[PRD](prd.md) · [Plugin Spec](../../spec.md) · [Source](../../../../../../src/rulesync/plugins/mols-agency/rules/overview.md)

## Application

[Plugin Spec](../../spec.md)의 공통 실행 원칙 중 런타임 지침으로 실제 필요한 부분만 Rule에 투영한다. 플러그인 설치 자체를 팀 운영 활성화로 간주하지 않는다. [Delegate](../../subagents/mols-agency-delegate/spec.md)의 역할과 [Mols Agency Skill](../../skills/mols-agency/spec.md)의 재사용 지침을 중복 소유하지 않도록 설계한다.

벤더별 로딩 방식은 [Antigravity](../../antigravity/spec.md), [Codex](../../codex/spec.md) 명세를 따른다.

## Open Decision

독립 Rule의 필요성 및 적용 범위·로딩 시점은 Skill과의 중복, 일반 작업에 대한 영향, 실제 벤더 지원을 검증한 뒤 확정한다. Rule이 제공하는 별도 가치가 없으면 제거도 고려한다.
