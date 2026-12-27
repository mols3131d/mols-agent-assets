---
name: mols-code-review-simplicity
description: >-
  Review implemented code specifically for AI slop, overengineering,
  unnecessary abstractions, or scope creep. Use for dedicated simplicity
  reviews, assigned reviews from this perspective, or questions about
  removing complexity. Skip general code reviews, author decisions on
  feedback, AI authorship detection, and refactoring requests.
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

`mols-code-review`에서 역할·범위에 맞는 지침과 보고 규약을 읽고 적용한다. 위임할 때는 리뷰어에게 이 스킬로 단순성을 검토하도록 지정한다. 개별 리뷰어는 재위임하지 않는다.

검토 대상은 읽기 전용이다. 공통 지침을 읽을 수 없으면 누락된 자료와 제약을 밝힌다. 이때 위임과 보고서 저장은 보류하고 직접 검토를 맡은 경우에만 제공된 근거로 답한다.

## Review

1. 요청과 실제 소비자가 요구하는 동작을 확인한다. 변경 리뷰에서는 추가·악화된 복잡성을 기존 비용과 구분한다.
2. 필요한 동작보다 넓은 설정·확장점, 전달만 하는 계층, 중복된 정책과 방어, 호출자마다 분기가 늘어나는 공통화를 찾는다. 주석·타입·테스트가 어떤 오해나 결함을 막는지도 본다.
3. 후보가 맡는 책임을 추적한다. 호출자가 적어도 공개 이름·동적 등록·신뢰 경계·트랜잭션을 지킬 수 있다. 보장된 입력과 실제로 도달할 수 있는 실패를 구분한다.
4. 제거·직접 호출·기존 기능 재사용·독립 정책 분리 중 가장 작은 대안을 대입한다. 같은 입력·실패·변경에서 결과와 부수 효과, 호출자가 추적할 경로와 함께 고칠 코드·테스트를 비교한다.

## Assessment

- 단순화 제안에는 위치, 현재 비용, 더 작은 대안과 계약을 지키는 근거를 적는다. 비용이 호출자에게 옮겨가거나 실익이 없으면 제안하지 않는다.
- 현재 계약을 위반하면 발생 조건과 영향을 결함으로 한 번만 보고한다. 이후 정책 변경 때의 비용과 구분한다.
- 판정에 필요한 근거가 부족하면 결론을 가를 확인 사항을 밝힌다. 작성 주체를 추정하거나 코드량·사용 횟수·스타일만으로 지적하지 않는다.
- 근거 있는 지적이 없으면 그 결과와 검토 범위·한계를 알리고 끝낸다.
