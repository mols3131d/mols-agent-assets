---
name: mols-code-review-simplicity
description: >-
  Request or perform a focused code review for AI slop, overengineering,
  unnecessary abstractions, redundant defenses, or scope creep. Use for
  assigned simplicity reviews and questions about whether a change can
  reuse existing behavior or safely remove complexity. Excludes general
  code reviews, author decisions on feedback, authorship detection, and
  requests to refactor code.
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

## Find Candidates

요구사항에서 소비자가 관찰할 결과와 실패 조건을 정한다. 대표 호출을 따라 그 결과를 만드는 지점을 찾는다. 변경 리뷰에서는 새로 생기거나 커진 비용만 변경에 귀속한다.

대상에 해당하는 단서만 추적한다. 코드가 있으면 변경 설명에 없는 근거도 직접 찾는다.

- **범위와 재사용** — 설정·공개 API·의존성·전달 계층을 누가 선택하거나 호출하는지 찾는다. 변경 밖에서 같은 규칙을 쓰는 경로와 그 규칙의 소유자를 찾는다. 표준 라이브러리·프레임워크·기존 구현의 기본값, 오류와 출력이 요구에 맞는지 대조한다.
- **방어와 타입** — 반복 검사·기본값·타입 단언에서 값의 생성 지점까지 거슬러 올라간다. 타입이 허용하는 상태와 실제 진입 경로에서 가능한 상태를 비교한다. 외부 입력·저장 데이터와 검증 후 상태 변화도 확인한다.
- **캐시와 비동기 처리** — 캐시가 공유되는 범위와 무효화 시점, 작업의 완료·실패를 전달할 책임을 찾는다. 지연·재시도 전에 최초 실패 지점을 추적한다. 실제 부하나 호출 제약을 확인하되 측정치 부재만으로 제거를 권하지 않는다.
- **잘못된 공통화** — 모드·플래그별로 호출자를 나눈다. 한쪽 정책만 바꿀 때 다른 쪽도 인자나 검증을 고쳐야 하는지 본다.
- **주석과 테스트** — 주석만 설명하는 제약과 테스트가 관찰하는 결과를 찾는다. 구현이 잘못돼도 통과할 경로를 대입한다.

## Compare Alternatives

1. 제거·직접 호출·기존 기능 재사용·독립 정책 분리 중 적합한 대안을 고른다. 원인을 고치면 함께 사라지는 방어와 우회 처리를 찾는다.
2. 같은 입력과 실패 조건에서 결과·순서·부수 효과를 대조한다. 외부 등록과 트랜잭션처럼 호출부에 보이지 않는 책임도 확인한다. 테스트 통과만으로 동등성을 단정하지 않는다.
3. 현 구현과 대안에 같은 요구 변경을 대입한다. 호출자까지 포함해 추적할 경로와 함께 고칠 코드·테스트를 비교한다.

## Assessment

- 같은 원인에서 나온 증상은 묶는다. 현재 계약 위반은 발생 조건과 영향을 입증해 단순화 제안보다 먼저 보고한다.
- 이해·변경·검증 비용이 전체적으로 줄어들 때만 단순화를 제안한다. 위치, 현재 비용, 대안과 계약을 보존하는 근거를 적는다. 여러 파일에 걸치면 판단을 가른 호출부와 규칙의 위치를 연결한다.
- 근거가 부족하면 결론을 가를 확인 사항을 밝힌다. 작성 주체를 추정하거나 코드량·사용 횟수·문체만으로 지적하지 않는다.
- 근거 있는 지적이 없으면 요청한 개수와 무관하게 그 결과와 검토 범위·한계를 알리고 끝낸다.
