# Mols Spawn Subagent PRD

## Goal

서브에이전트나 독립 에이전트 세션을 호출하기 전에 주입하는 간결한 컨텍스트 스킬(`mols-spawn-subagent`)로, 호출 타당성 판단과 실행 방식(`Native` vs `Independent`) 선택 및 실행을 일관되게 처리한다.

## Requirements

- `SKILL.md`는 호출 여부 판단(`1. Spawn Gate`), 실행 방식 선택(`2. Select Execution Mode`: 환경 지원 여부 → `mols-<class>-<name>` 클래스 라우팅), 실행(`3. Execute`: Native 기본 도구 vs 환경 제공 Independent 도구·기존 세션 재사용)을 간결한 결정 표 형태로 제공한다.
- 호출 이점(명시적 요구, 병렬·백그라운드 실행, 컨텍스트 분리)이 없으면 호출하지 않고 직접 처리한다.
- 실행 환경을 식별할 수 없거나 독립 세션 호출 기능이 없으면 `Native`를 선택한다.
- 독립 세션이 가능한 환경에서는 대상 클래스(`B`: `Independent`, `C`: Native 세션 유지 지원 시 `Native` 아니면 `Independent`, `D` 또는 클래스 없음: `Native`)로 실행 방식을 결정한다.
- 에이전트 클래스(`A`–`D`)의 상세 정의·호출 경계·세션 계약 패턴은 스킬 패키지가 아닌 `catalog/patterns/context-engineering/agent-classes.md`에서 관리한다.

## Non-Goals

- 새로운 서브에이전트 자산의 설계·작성·리뷰(`mols-agent-asset`)
- Native 호출 방법이나 ADE별 도구 사용법의 상세 복제
- 모든 작업의 위임·병렬화 강제

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| 명시적 요구·병렬·컨텍스트 분리 이점이 없음 | 서브에이전트를 호출하지 않고 직접 처리 |
| 실행 환경 식별 불가 또는 독립 세션 미지원 | `Native` 선택, 클래스 라우팅 생략 |
| 독립 세션 지원 환경에서 `B` 클래스 호출 | `Independent` 선택, 적합한 기존 세션 우선 재사용 |
| 독립 세션 지원 환경에서 `C` 클래스 호출 | Native 세션 유지 지원 시 `Native`, 미지원 시 `Independent` |
| `D` 클래스 또는 클래스 없는 일반 서브에이전트 호출 | `Native` 선택 |
