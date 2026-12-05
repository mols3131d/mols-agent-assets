# Codex Spec

대응 패키지: `src/rulesync/plugins/mols-agency/codex/`. [공통 명세](../spec.md)의 벤더별 구현 차이만 정의한다. 초기 패키지 설계이며 설치·실행은 미검증이다.

## Packaging Contract

Codex의 네이티브 Plugin으로 Delegate Skill을 배포하고 필요한 Custom Agent 정의는 별도 등록 경로에 제공하는 방식을 검토한다. 고정된 Rulesync v43.18.0에는 Codex 전용 plugin packaging 타깃이 없다. codexcli 변환을 활용하되 추가 Packaging/Setup의 구체 계약은 확정하지 않았다.

- [Rulesync Plugin Packaging (v43.18.0)](https://github.com/dyoshikawa/rulesync/blob/v43.18.0/docs/guide/plugin-packaging.md)
- [Codex Plugins](https://developers.openai.com/codex/plugins/)
- [Codex Subagents](https://developers.openai.com/codex/subagents/)

현재 manifest는 비어 있고 공통 Subagent 원본에는 Antigravity 타깃만 지정되어 있다. Codex용 변환 설정, 패키지 형식과 Agent 등록 구현은 이후 추가한다. 기존 지침·설정·사용자 자산을 무단 덮어쓰지 않는다.

## Runtime Mapping

| 공통 계약 | 검토할 구현 |
| --- | --- |
| Delegate 진입 | Plugin Skill |
| Lead 및 specialist | Codex 네이티브 Custom Agent·Subagent, TOML 변환 및 등록 |
| 선택적 의존성 | Codex 호출 가능 범위와 관리 기능 |
| 공통 Rule | Skill 활성화 지침 또는 필요한 별도 AGENTS.md 설정 |
| 설치 | 공식 지원 여부 확인 후 사용자 승인 기반 Setup/Onboarding |
| 권한 | 런타임 Sandbox와 파일 접근·격리 정책 |
| 모델·추론 | Codex Custom Agent가 제공하는 설정으로 매핑 |

플러그인 설치만으로 Custom Agent나 플러그인 캐시 내 AGENTS.md가 자동 적용된다고 가정하지 않는다. Setup을 통한 등록, 재로딩, 사용자·프로젝트 범위, 업데이트·제거 시 충돌 및 복구를 검증한다. 별도의 멀티 에이전트 실행 엔진을 기본 도입하지 않는다.

## Verification and Open Decisions

- Rulesync 변환·패키징 및 네이티브 manifest 검증
- 설치 이후 필요한 Agent 발견과 등록·설정 재로딩, 동일 Lead 병렬화 및 중첩 호출
- 역할별 모델·추론과 작업공간·Sandbox·경로별 권한 강제
- 공통 Skill·Rule 적용 및 정식 산출물 보호와 임시 실험의 동시 충족

공통 요구사항을 충족하지 못하는 기능은 차이와 한계를 명시한다. 실행 검증 전 지원 완료로 표시하지 않는다.
