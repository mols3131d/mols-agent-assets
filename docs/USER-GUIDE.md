---
description: 필요한 Agent Asset, 패턴과 템플릿을 찾아 사용하는 방법을 안내합니다.
---

# User Guide

## Browse

- Agent Assets: [Rules](../src/rulesync/rules/) · [Skills](../src/rulesync/skills/) · [Subagents](../src/rulesync/subagents/)
- Catalog: [Patterns](../catalog/patterns/) · [Templates](../catalog/templates/)

## Direct Use

필요한 자산을 직접 참고하거나 사용하는 도구의 형식에 맞게 가져옵니다. Skill은 지원 파일을 포함해 디렉터리 단위로 가져옵니다.

## Agent Execution

- 네이티브 Subagent는 해당 런타임의 등록·호출·권한 설정을 따릅니다. 이 저장소에서 `rulesync generate`는 `.rulesync/subagents`를 통해 작성 원본을 직접 사용하므로 벤더별 frontmatter를 유지합니다. 심볼릭 링크를 지원하는 Git checkout이 필요합니다. `delete: true`가 적용되므로 직접 관리하는 네이티브 에이전트 파일이 있다면 생성 전 `rulesync generate --dry-run`으로 삭제 대상을 확인합니다.
- 별도 세션을 실행하는 ADE에서는 해당 역할의 본문을 세션 지침으로 적용하고, 필요한 모델·도구·권한은 실행 환경의 프로파일이나 설정에 맞춥니다. 원격 Rulesync `sources`로 가져온 에이전트는 벤더별 frontmatter가 제거되므로 권한 설정이 보존된다고 가정하지 않습니다.
- 현재 ADE의 네이티브 세션·위임·메시지 기능을 활용합니다. 역할 적용을 위해 별도 오케스트레이션 런타임을 중첩하거나 동일 작업을 중복 위임하지 않습니다. 호출·권한 제한을 다른 실행 경로로 우회하지 않습니다.
