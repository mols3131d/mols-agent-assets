---
name: prj-task-management
description: >-
  이 저장소의 작업 선택, 태스크 등록·추적, 진행 상태 갱신 및 인계에
  GitHub Projects를 사용한다. 일반 GitHub 객체 작성이나 다른 저장소의
  작업 관리에는 사용하지 않는다.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Project Task Management

현재 저장소에 대응하는 GitHub Project의 **README를 작업 관리 정책의 정본으로 사용**한다.

1. 명시된 Project 또는 현재 저장소와 연결된 Project를 실제 접근 권한으로 식별한다. 여러 후보가 있으면 임의 선택하지 않는다. README와 필요한 현재 field·item 상태만 읽는다.
2. 요청된 작업을 우선 처리한다. 다음 작업 선택을 위임받으면 README의 선정 기준을 적용한다. 실행 전에 기존 item·의존성·진행 중인 작업과 충돌 여부를 확인한다.
3. README가 요구하는 시점에 해당 item과 필요한 Project 기록만 갱신한다. 실제 write 결과를 확인한다. 작업을 다시 시작하거나 인계할 때 현재 상태를 재조회한다.
4. Issue·PR 등 공개 객체 작성은 저장소의 GitHub 정책과 해당 template을 따른다. Project 내부 정보나 운영 기록을 공개 본문·comment·commit에 복제하지 않는다.

Project의 정책·field·workflow를 이 Skill에서 정의하지 않는다. Project나 README에 접근할 수 없으면 작업 관리의 차단 범위를 알린다. 사용자에게 직접 요청받은 독립 작업까지 막지 않되, Project에 기록했다고 주장하거나 대체 backlog를 만들지 않는다.
