---
name: mols-work-state
description: >-
  Record delegated work, save checkpoints, or resume work.
  Use before starting multi-step changes yourself or making external changes
  that are hard to undo or could be applied twice.
  Covers commits, session artifacts, handoffs, wrap-ups, and drafting, creating,
  or updating issues and tasks in shared or personal trackers, including
  metadata and relationships. Skip issue lookup or summaries alone.
compatibility: >-
  Checking the status of child delegations on resume requires mols-spawn-subagent.
targets: ["*"]
---

# Work State

- 저장소·도구의 규칙·양식·관행을 우선한다. 없을 때만 예시를 참고한다.
- 공동 작업은 팀이, 개인 작업은 개발자가 정한 곳에 기록한다. 기록이 나뉘면 정보별 정본을 연결한다.
- 요청·위임 범위 안에서만 변경한다. 결과와 확인용 리비전·경로·링크를 짧게 전한다.
- 위임, 다단계 직접 변경, 중복 가능하거나 되돌리기 어려운 외부 변경(작업 항목 등록 등) 전에 [Session Checkpoint](references/artifact.md#session-checkpoint)를 따른다.

## Visibility

- 봇 이름·내부 역할은 OWNER 전용 비공개 기록에만 쓴다. 공유 초안·인계 자료에서도 뺀다.
- 개인 기록은 협업에 필요한 내용만 공유한다. 링크·첨부도 수신자 열람 범위에 맞춘다.
- 모든 기록·초안에서 개인정보(PII)와 비밀값을 뺀다.

## References

- [Commit](references/commit.md) — 커밋 또는 복구 리비전 선택
- [Artifact](references/artifact.md) — 위임 전 과정 기록, 세션 맥락 보존·복구
- [Work Tracking](references/tracking.md) — 작업 항목 작성·갱신, 기록 위치 선택
- [Work Wrap-up](references/wrap-up.md) — 마무리·인계
