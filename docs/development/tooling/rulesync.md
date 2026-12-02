---
description: 이 저장소의 외부 자산 설치, 잠금 이전과 생성 규칙을 확인할 때 사용합니다.
---

# Rulesync

- 외부 자산 설치와 생성은 개발 환경 준비와 별도로 승인받습니다. 저장소 루트에서 `mise exec -- rulesync install --frozen`으로 잠금을 재현합니다. GitHub 인증이 필요하면 설치 프로세스에 `GITHUB_TOKEN` 또는 `GH_TOKEN`을 전달합니다.
- Transport나 잠금 형식만 이전할 때는 `rulesync install`로 기존 revision을 유지합니다. Integrity가 바뀌면 같은 revision의 파일 목록과 내용을 대조합니다. 이후 `install --frozen`이 성공하고 잠금이 그대로인지 확인합니다.
- 재사용 자산은 지원하는 `targets`를 개별적으로 명시합니다. `agentsskills`는 필요한 내부 소비자에만 사용합니다.
- Hook을 배포할 때는 `.rulesync-hooks-lock.json`을 유지하고 생성 미리보기에서 기존 handler 변경을 확인합니다. 같은 출력 루트에는 Antigravity IDE와 CLI의 서로 다른 Hook 구성을 생성하지 않습니다.
- CLI를 갱신할 때는 `mise run rulesync-doctor`, `mise run rulesync-preview`와 생성 결과의 diff를 확인합니다. 외부 자산 revision은 별도로 갱신합니다.

명령과 target 지원은 [공식 Rulesync Skill](https://github.com/dyoshikawa/rulesync/blob/main/skills/rulesync/SKILL.md)과 설치된 CLI의 `rulesync docs`에서 확인합니다.
