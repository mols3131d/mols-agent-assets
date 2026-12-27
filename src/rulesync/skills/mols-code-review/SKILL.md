---
name: mols-code-review
description: >-
  Request or perform a code quality review of a PR, commit, patch, worktree, or current code.
  Includes assigned reviews, self-review, focused questions, and rechecking
  prior findings. Excludes coordinating multiple reviews, synthesizing existing
  reports, author responses, and specialized reviews of standalone design
  documents, agent assets, or harnesses. For a dedicated AI slop or
  overengineering review, prefer mols-code-review-simplicity when available.
claudecode:
  argument-hint: "[review target] [focus]"
copilot:
  argument-hint: "[review target] [focus]"
copilotcli:
  argument-hint: "[review target] [focus]"
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Code Review

## Principles

- 기본은 코드 품질 리뷰다. 정확성·회귀 위험, 가독성·변경 용이성, 테스트가 놓친 동작 중 대상에 중요한 문제를 본다.
- 명시된 요구사항, 의도한 동작, 실제 소비자와 기술 계약으로 판단한다. 현재 구현이나 구현자·이전 리뷰어의 주장만으로 의도를 단정하지 않는다.
- 결함의 발생 조건·도달 가능한 경로·실질적 영향을 입증한다. 호출자 제약·보호 로직·상위 계약·의도한 변경은 반증이 될 수 있다.
- 검증 깊이는 위험·불확실성에 맞춘다. 정적 근거만으로도 입증할 수 있다. 결론·영향 평가가 바뀔 수 있을 때만 더 탐색하거나 실행한다.
- 설계·유지보수성 문제는 실제 이해·변경·검증 비용이나 계약 위험으로 설명한다.
- 가독성 문제는 오해하기 쉬운 규칙이나 반복 추적이 필요한 경로를 짚는다.
- 스타일 선호나 패턴 위반만으로 결함을 단정하지 않는다.

## Boundaries

- 대상은 읽기 전용이다. 자료 열람·보고서 작성은 검토 범위나 수정·승인·머지 권한을 넓히지 않는다.
- 실행 권한·테스트 분류를 지킨다. 임시 테스트·실패 유도·변경 전후 비교는 허용된 격리 환경에서만 수행한다. 실행 후 정리한다.
- 유료 API, 추가 과금, 고성능·고부하 연산은 자동 실행하지 않는다.
- 실제 서비스·공유 데이터에 영향이 있으면 명시적으로 승인된 안전한 환경에서만 실행한다.

## Reporting

- 출력 지시가 없으면 Git이 무시하는 숨김 디렉터리에 Markdown 보고서 한 개를 저장한다. 최종본 저장 시에만 [Artifact](references/artifact.md)를 따른다.
- 단일 리뷰의 최종본은 리뷰어 보고서다. 리뷰어가 공유 경로에 쓸 수 없을 때만 호출자가 본문을 대신 저장한다. 호출자는 핵심 결론과 경로를 전한다.
- 중요한 발견사항부터 위치·발생 조건·근거·영향을 적는다. 관찰과 추론, 심각도와 근거 확실성을 구분한다.
- 입증된 결함, 미검증 위험, 선택적 제안과 질문을 구분한다. 특정 해법을 강제하지 않는다.
- 발견사항이 없어도 실제 검토 범위·검증 내역과 판단에 중요한 한계를 밝힌다.
- 여러 판단은 한 보고서에 담는다. 같은 원인의 지적과 공통 근거는 한 번만 쓴다. 이전·신규 지적은 식별자로 구분한다.
- 호출자·저장소·도구·다른 에이전트 자산의 보고 규약을 우선한다. 형식 미지정 항목에만 [Review Template](templates/review.md)을 참고한다. 빈 섹션과 미치환 표시는 뺀다.

## References

공통 기준만 요청받으면 추가 자료를 읽지 않는다. 지정된 역할·검토 방식이 우선이다.

### Review Mode

- **리뷰 지시** — 기본적으로 구현에 참여하지 않은 서브에이전트 한 명을 이 스킬의 개별 리뷰어로 지정한다.
  - 독립 컨텍스트에 원자료·요구사항, 대상 상태·비교 기준, 관점·출력 조건을 전달한다.
  - 위임 권한이나 독립 컨텍스트가 없으면 제약을 밝힌다. 허용된 직접 검토는 독립 검토와 구분해 보고한다.
- **리뷰 수행** — 개별 리뷰어로 배정받거나 직접 검토를 요청받으면 재위임 없이 담당 범위를 검토한다.
  - 셀프 리뷰는 구현·테스트의 공통 가정을 실제 호출자와 계약에 비춰 검토한다.
- **관련 스킬** — 여러 리뷰 조율·기존 결과 종합은 `mols-code-review-coordination`, 수용 판단·작성자 대응은 `mols-code-review-response`를 쓴다.

### Scope and Focus

- 범위 — 대상과 비교 기준으로 정한다. 모호한 부분과 확인 가능한 범위를 함께 밝힌다.
- 관점 — 범위 안에서 우선 검토할 문제다. 관점이 여럿이어도 리뷰어 수는 같다.

요청한 판단에 맞는 자료만 읽는다.

- [Differential](references/differential.md) — PR·커밋·패치·작업 트리의 변경과 영향(한 관점으로 변경 전반을 검토할 때 포함)
- [Holistic](references/holistic.md) — 변경 시점과 무관한 대상 코드의 현 상태 전반
- [Targeted](references/targeted.md) — 특정 동작·계약·실패 가설에 관한 질문(PR 내 질문 포함)
- [Follow-up](references/follow-up.md) — 리뷰어로서 이전 지적의 타당성·해소 여부와 수정에 따른 회귀 확인

특정 질문이나 이전 지적만 다루면 전후 비교 시에도 Differential을 생략한다. 복합 요청은 공통 근거를 재사용하되 종료 조건은 범위별로만 적용한다.

### Supporting Guidance

- [Verification](references/verification.md) — 테스트의 결함 탐지력 평가 또는 재현·측정 등 실행 검증
- `mols-coding` — 사용 가능하면 설계(`Design`)·품질(각 품질 섹션의 심화 자료)·언어별 지침을 반례 탐색에 쓴다.
