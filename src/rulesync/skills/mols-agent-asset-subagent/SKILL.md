---
name: mols-agent-asset-subagent
description: >-
  Author and maintain Subagents for isolation, model tiering, permissions, or
  parallelism. Balances mechanical harnessing via runtime settings against
  higher cost and lower provider neutrality, covering minimal handoffs, least
  privilege, and termination. Uses mols-agent-asset for shared writing, cost,
  description, and progressive-loading standards. Do not use for Rules, Skills,
  or read-only asset reviews.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Agent Asset Subagent

`description` 기반 판단 또는 직접 선택으로 호출되는 Subagent·Agent 정의와 병렬 위임 구조를 작성·개선한다.

## Adoption Gate and Trade-Off

Subagent는 다른 자산보다 프로바이더 중립성이 낮고 실행 비용이 증가하지만, 런타임 설정으로 기계적 하네싱을 강제하기 가장 좋은 자산이다. 아래 조건 중 실질적 이점이 비용 증가를 정당화할 때만 도입한다.

| 도입 조건 | 핵심 판단 |
| --- | --- |
| 컨텍스트 분리 | 작업 맥락을 격리해 본 세션 오염이나 선행 편향을 막아야 함 |
| 모델·추론 분리 | 탐색·요약·심층 검토 등 작업 난이도에 맞는 모델 등급·추론 수준이 다름 |
| 권한·작업 범위 분리 | 읽기 전용, 특정 도구 제한, 샌드박스 등 더 좁은 권한 경계가 필요함 |
| 병렬 실행 | 독립 탐색·검토 작업을 동시에 수행해야 함 |
| 기계적 하네싱 | 자연어 금지문보다 런타임 설정 필드로 제약을 강제하는 편이 안전함 |

위 이점 없이 이름 변경이나 형식적 단계 분할만을 위해 분리하지 않으며, 동일 컨텍스트에서 충분하면 Skill(`mols-agent-asset-skill`)로 유지한다.

## Workflow

1. 대상 프로젝트 규칙과 기존 Agent·Subagent 정의를 확인한다.
2. 도입 정당성과 비용·프로바이더 중립성 트레이드오프를 먼저 점검한다.
3. 필요한 조건부 레퍼런스와 `mols-agent-asset` 전역 레퍼런스를 선택 로드해 작성·개선한다.
4. 변경 후 `description` 첫 문장(100자 이내), 최소 권한, 기계적 제어 현실성, 최소 인계와 종료 조건을 확인한다.

## References

필요한 판단에 해당하는 레퍼런스만 읽는다.

| 판단 주제 | Reference |
| --- | --- |
| 도구·권한·샌드박스 기계적 하네싱, 모델·추론 분리, 프로바이더 제약 | [Harnessing and Isolation](references/harnessing-and-isolation.md) |
| 최소 인계, 컨텍스트 격리, 병렬 실행, 호출자 조정과 종료 보장 | [Handoff and Parallelism](references/handoff-and-parallelism.md) |

- 전역 참조(`mols-agent-asset`): 공통 지침·문장·섹션 기준(`SKILL.md`의 `Writing Effective Assets`), 비용 최적화(`cost-efficiency`), `description` 작성 기준(`description-authoring`), 점진적 로딩(`progressive-loading`)은 패밀리 공통 기반 `mols-agent-asset`을 정본으로 참조한다.

## Boundary

- Rule 작성·정리, Skill 작성·관리, 읽기 전용 자산 리뷰는 다루지 않는다.
- 런타임 선택률·행동 성능 평가(Eval), 오케스트레이션 런타임·스케줄러·실행기 구현은 범위 밖이다.
- 빠르게 변하는 벤더별 설정 필드와 도구 별칭 정본은 복제하지 않고 공식 출처를 확인한다.
