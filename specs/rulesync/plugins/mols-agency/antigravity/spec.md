# Antigravity Spec

[Plugin Spec](../spec.md) · [Package manifest](../../../../../src/rulesync/plugins/mols-agency/antigravity/plugin.json)

## Native Projection

Rulesync의 `antigravity-plugin` 타깃으로 채택된 Rule·Skill·Subagent를 네이티브 패키지에 생성한다. Subagent의 벤더별 Frontmatter는 원본의 `antigravity-plugin` 섹션에서 변환한다. 변환한 컴포넌트를 수동으로 중복 관리하지 않는다. 출력 루트 이름과 논리적 플러그인 이름이 다르므로 manifest의 `name`은 플러그인 식별자를 명시한다.

[Delegate](../subagents/mols-agency-delegate/spec.md)는 `mainAgent: true`, `subagent: false`로 사용자 직접 선택만 허용한다. Rulesync 작성 원본은 `subagents/`에 두되 네이티브 `agents/`로 변환한다. Advisory Lead의 Human 직접 자문 진입은 기존대로 유지한다. Rule의 필요성 및 적용 범위는 [Overview Rule Spec](../rules/overview/spec.md#open-decision)이 결정하며, 네이티브 Rule 로딩은 그 결정에 맞춰 검증한다. 다른 역할의 실제 등록과 Skill 지침 적용의 관계는 설치 후 확인한다. `agents`에 선언하는 상대 경로는 생성된 네이티브 패키지에서 해석되어야 한다. 이 선언이 엄격한 호출 allowlist인지는 검증되지 않았다.

## Capability Mapping

서브에이전트별 실제 모델·도구·명령 실행 정책은 [공통 작성 원본](../../../../../src/rulesync/plugins/mols-agency/subagents)이 소유한다. 설정 변경은 [공통 모델·추론 요구사항](../prd.md#core-requirements), 역할 PRD의 고유 모델 목적 및 [공통 권한 계약](../spec.md#context-and-permissions)을 충족해야 한다. Verification Lead 및 Analyst에 더 높은 모델 등급을 배분한 이유는 검증·해석 품질의 개선 가능성이며 비교 평가를 통해 조정한다.

실증 역할에 셸 실행을 허용할 경우 실행 작업의 관리 능력도 보존한다. 위임을 담당하는 역할에는 호출과 결과 관리에 필요한 도구가 함께 제공되어야 한다. 프로젝트 Rule·Hook을 잃지 않기 위해 사용자화 상속을 유지하는 설계를 택했다. 불필요한 Skill·Agent·MCP 노출을 통제하는 방식은 검증 대상이다.

`mainAgent`·`subagent`로 진입 위치를, `tools`로 도구 접근을 제한한다. 위임 역할에만 호출·관리 도구를 제공하고 specialist에는 위임 도구를 추가하지 않는다. `agents`는 검증된 강제 allowlist가 아니며, 사용자화 상속을 통한 추가 호출 가능성도 확인해야 한다.

`tools`·`commandExecutionPolicy`만으로 경로별 쓰기를 제한할 수는 없다. 호출 시 런타임이 제공하는 작업공간 격리(`Workspace`)와 상위 Agent의 권한 상속을 활용하고, 경로·명령·MCP 허용 범위의 구체 값은 대상 프로젝트의 권한 정책에 맡긴다. 사용자화 상속과 프로젝트 지침을 보존하면서 역할별 파일 보호 및 실증 허용을 검증한다. 미지원 agent-specific 권한 필드를 추정해 추가하지 않는다.

## Verification

- Rulesync 변환 및 `agy plugin validate`, manifest와 네이티브 컴포넌트 로딩, Rule·Skill의 적용 범위.
- Delegate의 사용자 직접 선택과 `invoke_subagent` 호출 거부, 다른 Agent의 발견·호출, 의존성 경로 해석, 중첩·병렬 호출, 도구 및 관리 기능.
- 순수 검토와 구현 중 검증의 호출 주체 구분, Implementation Lead의 Verification Lead 직접 호출, 기존 호출자로의 수정 요청 반환과 검증 세션 재사용·재검증, Delegate의 수평 확장 조율과 순환 대기 방지. 지원되지 않는 세션·조율 기능은 한계로 명시한다.
- 모델 등급과 추론 강도의 실제 적용, Main Agent와 Subagent 실행 시 차이.
- specialist의 하위 호출·임의 Agent 정의 제한, 선언 밖 Agent 접근, 사용자화 상속·MCP 접근, 직접 편집 및 셸 경유 보호 파일 변경 방지와 임시 실험의 동시 충족.

변환과 런타임 지원은 버전 변경 시 다시 확인한다. 위 항목은 수용 기준이며 검증 완료를 의미하지 않는다.

## References

- [Rulesync Plugin Packaging — v43.18.0](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/docs/guide/plugin-packaging.md)
- [Antigravity Build Plugins](https://antigravity.google/docs/build-plugins)
- [Antigravity Subagents](https://antigravity.google/docs/subagents)
- [Antigravity Permissions](https://antigravity.google/docs/agent-permissions/)
