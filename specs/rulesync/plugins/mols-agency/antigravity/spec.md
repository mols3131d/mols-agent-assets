# Antigravity Spec

대응 패키지: `src/rulesync/plugins/mols-agency/antigravity/`. [공통 명세](../spec.md)의 벤더별 구현 차이만 정의한다. 현재 Frontmatter는 초기값이며 설치·실행 검증은 수행하지 않았다.

## Packaging Contract

Rulesync v43.18.0의 antigravity-plugin 타깃으로 rules, skills, subagents를 네이티브 컴포넌트 경로로 생성한다. 생성 가능한 컴포넌트는 이중 작성하지 않는다. 패키지 루트의 plugin.json에 이름 mols-agency를 명시한다. 현재 manifest는 빈 스캐폴드다.

- [Rulesync Plugin Packaging (v43.18.0)](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/docs/guide/plugin-packaging.md)
- [Antigravity Build Plugins](https://antigravity.google/docs/build-plugins)
- [Antigravity Subagents](https://antigravity.google/docs/subagents)

## Agent Projection

공통 Subagent 원본의 targets 및 antigravity-plugin 섹션을 네이티브 agents/의 Markdown + YAML로 변환한다. 실제 name, description, mainAgent, subagent, model, tools, agents 등 설정값은 src의 Frontmatter가 정본이다.

Lead의 선택적 specialist 및 독립 자문·연구 의존성을 agents에 선언한다. Advisory Lead는 직접 Human 자문을 위한 mainAgent 진입점도 가진다. 현재 다른 역할의 mainAgent는 비활성이다. Delegate Skill의 활성화와 메인 에이전트 실행 방식은 검증한다.

Research Lead의 중급 모델 및 Advisory Lead의 고성능 모델 요구사항을 각각 flash, pro 초기값으로 표현한다. Verification Lead와 Analyst의 pro는 검증 품질·분석 능력을 위한 시험적 초기값이며 나머지 모델은 inherit을 사용한다. 실제 추론 강도 및 메인·서브 실행 시 모델 적용 여부는 검증한다.

## Capability and Authority

모든 역할의 도구 목록에 파일 읽기·쓰기·편집, 웹 검색, 셸 실행 및 작업 관리를 포함하고 commandExecutionPolicy는 sandbox로 둔다. Lead에게만 위임·관리 도구를 명시한다. 정식 산출물 변경 범위는 [공통 명세](../spec.md)의 책임 계약을 따른다.

현재 inheritCustomizations는 true로 프로젝트의 필수 Rule·Hook을 보존하는 초기 결정이다. 상속된 Skill·Agent·MCP 등 불필요한 자산까지 노출되는지 검증한다. agents는 의존성 선언이며 강제 호출 allowlist로 확인된 상태가 아니다. tools 역시 경로별 쓰기 제한을 제공한다고 가정하지 않는다. 실제 작업공간·Sandbox·권한 정책으로 보호 대상과 임시 실험 영역을 구분해야 한다.

## Verification and Open Decisions

- Rulesync 생성과 실제 agy plugin validate, manifest 및 패키지 컴포넌트 로딩
- Main Agent 및 Subagent 등록, 중첩·병렬 호출, 선언된 agents 경로 해석
- 도구 이름·관리 기능, 상속 범위 및 MCP 접근, 모델 적용
- 임시 스크립트 생성·실행, 기존 scripts/tools 사용, 보호 파일의 편집 및 셸 경유 변경 제한
- 배포 시 필요한 Skill의 선택적 재사용과 Rule 적용 범위

위 항목은 수용 조건이며 현재 완료된 검증이 아니다. Rulesync/Antigravity 버전 변경 시 변환 계약과 런타임 지원 차이를 재검토한다.
