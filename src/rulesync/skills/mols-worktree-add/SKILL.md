---
name: mols-worktree-add
description: >-
  Create or reuse a Git worktree when requested or when an agent has decided
  to isolate work in one. Skip deciding whether to use worktrees, listing,
  reviewing, moving, or cleaning them up.
compatibility: Node.js 20+ and Git with worktree list --porcelain -z support.
targets: ["*"]
---

## Run

1. 호출자가 지정한 브랜치명을 쓴다. 생략하면 저장소 명명 규칙과 작업 목적에 맞춰 정한다. 병렬 작업은 `-<subtask>`로 구분한다.
2. 대상 저장소에서 [worktree-add.mjs](scripts/worktree-add.mjs)를 실행한다.

```text
node <skill-dir>/scripts/worktree-add.mjs <branch> [--base <revision>]
```

- `--base`는 호출자가 기준점을 명시할 때만 지정한다. 현재 위치·이름에서 분화를 추론하지 않고 기존 미커밋 변경을 유지한다.
- 원격이 없고 기준점도 생략됐다면 호출자에게 기준점을 요청한다.

## Outcome

- 종료 코드 `0`: stdout 절대 경로를 반환한다. 요청받은 경우에만 해당 경로에서 프로젝트 지침에 따라 환경을 초기화한다. IDE를 열거나 신뢰 설정을 바꾸지 않는다.
- 종료 코드 `2`(동명 브랜치·기존 worktree 존재): [Reuse](references/reuse.md)를 읽고 동일성 확인·승인 후 재개한다.
- 종료 코드 `1`: 원인을 보고하고 중단한다. 같은 브랜치에 worktree가 여럿이면 후보 경로를 알리고 어느 작업을 이어갈지 확인한다. 경로 충돌·fetch 실패·모호한 원격을 강제 옵션·임의 경로·임의 원격·캐시 기준점으로 우회하지 않는다. 상태 변경이나 부분 반영이 의심되면 재시도 전 실제 상태와 작업 목적을 다시 확인한다.
