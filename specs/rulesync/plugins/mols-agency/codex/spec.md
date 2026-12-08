# Codex Spec

[Plugin Spec](../spec.md) · [Package manifest](../../../../../src/rulesync/plugins/mols-agency/codex/plugin.json)

## Packaging Boundary

Rulesync v43.18.0 조사 기준 Codex 전용 플러그인 패키징 타깃이 없으므로 `codexcli` 변환과 별도 패키징·설정 절차의 조합을 검토한다. 공통 Skill과 네이티브 Custom Agent를 활용하는 방법의 적합성을 검증한다.

| 공통 계약 | 검토할 구현 |
| --- | --- |
| Delegate 진입 | 사용자 대면 Main Agent에서 [Mols Agency Skill](../skills/mols-agency/spec.md) 활성화 검토. Delegate를 호출 가능한 Custom Agent로 등록하지 않음 |
| Lead·specialist | Custom Agent TOML 변환 및 런타임 등록 |
| 공통 Rule | [Rule의 적용 결정](../rules/overview/spec.md#open-decision)에 따라 Skill 활성화 지침 또는 별도 `AGENTS.md` 설정 검토 |
| 권한·의존성 | 지원되는 네이티브 호출·Sandbox·작업공간 제약. 실제 경로·명령·승인 설정은 대상 프로젝트가 소유 |
| 모델·추론 | Custom Agent에서 지원하는 설정으로 매핑 |

## Setup and Lifecycle

플러그인 설치만으로 Custom Agent 또는 패키지 캐시의 AGENTS.md가 자동 적용된다고 가정하지 않는다. 필요하면 사용자 승인 기반 Setup/Onboarding을 검토한다. 등록·설정 재로딩, 사용자·프로젝트 설치 범위, 업데이트·제거 시 충돌 및 복구, 기존 사용자 설정·지침의 보존을 함께 설계한다.

패키징 방법 및 네이티브 등록의 구체 구현은 검증 후 결정한다. 해당 기능이 지원되지 않을 경우 공통 요구사항과의 차이를 명시한다. 지원되지 않는 역할별 제한을 임의 설정 필드나 자연어만으로 강제한다고 표현하지 않는다.

## Verification

- Rulesync 변환과 네이티브 패키지 형식 및 설치 후 Agent 발견·설정 재로딩.
- 사용자 대면 Delegate 활성화 및 하위 호출 대상 제외, 동일 Lead의 복수 호출 및 중첩 호출, 역할별 모델·추론 적용.
- 순수 검토와 구현 중 검증의 호출 주체 구분, Implementation Lead의 Verification Lead 직접 호출, 기존 호출자로의 수정 요청 반환과 검증 세션 재사용·재검증, Delegate의 수평 확장 조율과 순환 대기 방지. 지원되지 않는 세션·조율 기능은 한계로 명시한다.
- 채택된 Rule·Skill 로딩 및 [공통 권한 계약](../spec.md#context-and-permissions)의 실제 강제 여부.
- 사용자 설정을 보존하는 설치·업데이트·제거·복구.

## References

- [Rulesync Plugin Packaging — v43.18.0](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/docs/guide/plugin-packaging.md)
- [Codex Plugins](https://developers.openai.com/codex/plugins/)
- [Codex Subagents](https://developers.openai.com/codex/subagents/)
