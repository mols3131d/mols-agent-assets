---
name: mols-code-review-simplicity
description: >-
  Request or perform a focused code review for AI slop, overengineering,
  unnecessary abstractions, or scope creep. Includes assigned simplicity
  reviews and questions about whether specific code is worth keeping.
  Excludes general code reviews, author decisions on feedback, authorship
  detection, and requests to refactor code.
compatibility: >-
  Standard review modes, delegation, and report storage require access
  to mols-code-review and its applicable references.
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Code Simplicity Review

`mols-code-review`의 공통 원칙과 경계, 역할·범위에 맞는 지침과 보고 규약을 적용한다. 위임할 때는 리뷰어에게 이 스킬로 단순성을 검토하도록 지정한다. 개별 리뷰어는 재위임하지 않는다.

검토 대상은 읽기 전용이다. 공통 지침을 읽을 수 없으면 누락된 자료와 제약을 밝힌다. 이때 위임과 보고서 저장은 보류하고 직접 검토를 맡은 경우에만 제공된 근거로 답한다.

## Review

1. 요구사항과 실제 소비자가 의존하는 동작을 확인한다. 변경 리뷰에서는 새로 생기거나 커진 비용을 기존 비용과 구분한다.
2. 불필요해 보이는 설정·확장점, 전달 계층, 중복 검사, 호출자별 예외가 쌓인 공통 로직을 살핀다. 주석이 설명하는 제약, 타입 검사를 우회한 입력, 테스트가 놓치는 동작도 확인한다.
3. 후보를 없애면 사라지는 책임을 찾는다. 호출 횟수만으로는 외부 등록·입력 검증·트랜잭션의 필요성을 판단할 수 없다. 검사가 중복이라면 모든 진입 경로에서 앞선 검사의 보장이 유지되는지 확인한다.
4. 제거, 직접 호출, 기존 기능 재사용, 독립 정책 분리 중 적합한 대안을 대입한다. 같은 입력과 실패 조건에서 결과·순서·부수 효과가 유지되는지 본다. 테스트 통과만으로 동등성을 단정하지 않는다.
5. 현 구현과 대안에 같은 요구 변경을 대입한다. 호출자까지 포함해 추적할 경로와 함께 고칠 코드·테스트를 비교한다.

## Assessment

- 현재 계약 위반은 발생 조건과 영향을 입증해 결함으로 한 번만 보고한다. 이후 정책 변경 때의 비용과 구분한다.
- 단순화로 이해·변경·검증 비용이 전체적으로 줄어들 때만 제안한다. 위치, 현재 비용, 대안과 계약을 보존하는 근거를 적는다.
- 근거가 부족하면 결론을 가를 확인 사항을 밝힌다. 작성 주체를 추정하거나 코드량·사용 횟수·문체만으로 지적하지 않는다.
- 근거 있는 지적이 없으면 요청한 개수와 무관하게 그 결과와 검토 범위·한계를 알리고 끝낸다.
