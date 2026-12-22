---
name: mols-spawn-subagent
description: >-
  Load before spawning, delegating to, or reusing a subagent or independent
  agent session. Decides whether to spawn, selects Native vs Independent mode
  by host capability and agent class, and guides execution. Excludes standalone
  work without subagent calls or designing new subagent definitions.
compatibility: Spawning requires authorized runtime delegation tools or independent session tools.
targets: ["*"]
---

## 1. Spawn Gate

| Condition | Action |
| --- | --- |
| OWNER 또는 적용 지침이 호출·독립 검증을 요구함 | `2`로 진행 |
| 병렬·백그라운드 실행으로 소요 시간을 줄일 수 있음 | `2`로 진행 |
| 대량 탐색·실험·독립 판단으로 컨텍스트 오염·과잉을 막을 수 있음 | `2`로 진행 |
| 위 조건에 모두 해당하지 않음 | 호출하지 않고 직접 처리 |

## 2. Select Execution Mode

### 2.1 Independent Session Support

독립 세션 지원 여부는 현재 세션에 주입된 도구·환경 변수·명시된 컨텍스트로만 판단한다. CLI·스킬 설치 여부만으로 호스트(ADE)를 추정하지 않는다.

| Condition | Action |
| --- | --- |
| 현재 호스트를 식별할 수 없거나 독립 세션 호출 기능이 없음 | `Native` 확정 |
| 현재 호스트가 독립 세션 호출 기능을 제공함 | `2.2`로 진행 |

### 2.2 Agent Class

대상 이름의 클래스(`mols-<a|b|c>-<name>`)로 실행 방식을 결정한다. 클래스 접두사가 없으면 `D`(Leaf)로 본다.

| Class | Condition | Mode |
| --- | --- | --- |
| `B` | — | `Independent` |
| `C` | Native가 세션 유지를 지원함 | `Native` |
| `C` | Native가 세션 유지를 지원하지 않음 | `Independent` |
| `D` (접두사 없음) | — | `Native` |

## 3. Execute

| Mode | Action |
| --- | --- |
| `Native` | 현재 런타임의 기본 서브에이전트 호출 도구를 사용한다. |
| `Independent` | 역할·범위·작업 공간이 맞는 기존 독립 세션이 있으면 재사용하고, 없으면 현재 호스트(ADE)가 제공하는 독립 세션 도구(MCP·스킬 등)로 새 세션을 생성한다. |
