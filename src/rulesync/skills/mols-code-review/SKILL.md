---
name: mols-code-review
description: >-
  Request or perform a code quality review of a PR, commit, patch, worktree, or current code.
  Includes assigned reviews, self-review, focused questions, and rechecking
  prior findings. Excludes coordinating multiple reviews, synthesizing existing
  reports, author responses, and specialized reviews of standalone design
  documents, agent assets, or harnesses.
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

- 기본 관점은 코드 품질이다. 정확성과 회귀 위험, 가독성·변경 용이성, 테스트가 놓치는 동작 중 검토 대상에 중요한 문제에 집중한다.
- 명시된 요구사항, 의도된 동작, 실제 소비자와 기술 계약을 기준으로 판단한다. 현재 구현이나 구현자·이전 리뷰어의 주장만으로 의도를 확정하지 않는다.
- 결함으로 판정하려면 발생 조건, 도달 가능한 경로와 실질적 영향을 입증해야 한다. 호출자 제약, 보호 로직, 상위 계약과 의도된 변경은 반증이 될 수 있다.
- 검증 깊이는 위험과 불확실성에 맞춘다. 정적 근거만으로도 결함을 입증할 수 있다. 추가 탐색·실행은 결론이나 영향 평가를 바꿀 수 있을 때만 한다.
- 설계·유지보수성 문제는 실제 이해·변경·검증 비용이나 계약 위험으로 설명한다. 가독성 문제는 오해할 수 있는 규칙이나 반복해서 추적해야 하는 경로를 짚는다. 스타일 선호나 패턴 위반만으로 결함을 판정하지 않는다.

## Boundaries

- 검토 대상은 읽기 전용이다. 관련 자료의 열람이나 보고서 작성으로 검토 범위나 수정·승인·머지 권한이 확대되지 않는다.
- 임시 테스트·실패 유도·변경 전후 비교는 허용된 격리 환경에서만 수행하고 정리한다. 실행 권한과 테스트 분류를 준수한다.
- 유료 API, 추가 과금, 고성능·고부하 연산은 자동 실행하지 않는다. 실제 서비스·공유 데이터에 영향을 주는 실행은 명시적으로 승인된 안전한 환경에서만 수행한다.

## Reporting

- 별도 출력 지시가 없으면 Git이 무시하는 숨김 디렉터리에 Markdown 보고서 한 개를 저장한다. 최종 보고서를 저장할 때만 [Artifact](references/artifact.md)를 따른다.
- 단일 리뷰에서는 리뷰어의 보고서가 최종 결과다. 호출자는 핵심 결론과 경로를 전달한다. 리뷰어가 공유 경로에 쓸 수 없을 때만 호출자가 본문을 대신 저장한다.
- 중요한 발견사항부터 위치, 발생 조건, 근거와 영향을 밝힌다. 관찰과 추론, 심각도와 근거의 확실성을 구분한다.
- 입증된 결함, 미검증 위험, 선택적 제안과 질문을 구분한다. 특정 해법을 강제하지 않는다. 발견사항이 없어도 실제 검토 범위, 수행한 검증과 판단에 영향을 주는 한계를 밝힌다.
- 여러 판단은 한 보고서에 담는다. 동일 원인의 지적과 공통 근거는 한 번만 적고 이전 지적과 새 발견사항의 식별자를 구분한다.
- 호출자·저장소·도구·다른 에이전트 자산의 보고 규약을 우선한다. 형식이 정해지지 않은 항목에만 [Review Template](templates/review.md)을 참고한다. 빈 섹션과 미치환 표시는 생략한다.

## References

공통 기준만 요청받으면 추가 자료를 읽지 않는다. 지정된 역할과 검토 방식이 기본값보다 우선한다.

### Review Mode

- **리뷰 지시** — 기본적으로 구현에 참여하지 않은 서브에이전트 한 명에게 이 스킬의 개별 리뷰어 역할을 맡긴다. 독립된 컨텍스트에 원자료, 요구사항, 대상 상태와 비교 기준, 관점과 출력 조건을 전달한다. 위임 권한이나 독립된 컨텍스트가 없으면 제약을 밝힌다. 허용된 직접 검토는 독립 검토와 구분해 보고한다.
- **리뷰 수행** — 개별 리뷰어로 배정받았거나 직접 검토를 요청받으면 재위임 없이 담당 범위를 검토한다. 셀프 리뷰에서는 구현과 테스트가 공유하는 가정을 실제 호출자와 계약에 비춰 검토한다.
- **관련 스킬** — 여러 리뷰를 조율하거나 기존 결과를 종합할 때는 `mols-code-review-coordination`을 사용한다. 수용 판단이나 작성자 대응에는 `mols-code-review-response`를 사용한다.

### Scope and Focus

검토 대상과 비교 기준이 범위를 정한다. 불명확한 부분은 확인 가능한 범위와 함께 밝힌다. 관점은 그 범위에서 우선 살펴볼 문제다. 여러 관점을 지정해도 리뷰어 수는 바뀌지 않는다.

- [Differential](references/differential.md) — PR·커밋·패치·작업 트리의 변경과 영향을 검토할 때. 한 관점으로 변경 전반을 검토할 때도 포함한다.
- [Holistic](references/holistic.md) — 변경 시점과 관계없이 지정된 코드의 현재 상태 전반을 평가할 때.
- [Targeted](references/targeted.md) — 특정 동작·계약·실패 가설에 관한 질문에 답할 때. PR 안의 질문도 포함한다.
- [Follow-up](references/follow-up.md) — 리뷰어로서 이전 지적의 타당성·해소 여부와 수정에 따른 회귀를 확인할 때.

요청한 판단에 해당하는 자료만 읽는다. 특정 질문이나 이전 지적만 검토할 때는 변경 전후를 비교해도 Differential을 추가하지 않는다. 여러 판단을 함께 요청받으면 공통 근거를 재사용하고 종료 조건은 각 범위에만 적용한다.

### Supporting Guidance

- [Verification](references/verification.md) — 테스트가 결함을 탐지할 수 있는지 평가하거나 재현·측정 등 실행 검증이 필요할 때.
- `mols-coding` — 사용할 수 있으면 설계·품질·언어별 지침을 반례 탐색에 활용한다. 설계는 `Design`에서, 품질 심화 자료는 각 품질 섹션에서 선택한다.
