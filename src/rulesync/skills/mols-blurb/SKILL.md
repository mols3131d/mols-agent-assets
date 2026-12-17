---
name: mols-blurb
description: Writing concise selection and routing blurbs for discovery and consumption.
targets: ["*"]
---

- 목적, 대상, 인접 후보와 갈라지는 고유 특징을 담는다.
- 선택 조건과 소비 전 필수 제약을 본문에 숨기지 않는다.
- 인접 후보와 겹치는 경계는 제외 조건으로 명시한다.
- keyword 나열 대신 소비자가 찾는 의도와 표현을 쓴다.
- 선택 신호와 본문 절차·실행 지시를 섞지 않는다.
- 인접 후보 범위까지 끌어안는 포괄적 문구나 충돌하는 경계를 쓰지 않는다.
- 소비자 환경에서 의미 없는 내부 분류나 내부 path를 넣지 않는다.

## Length Checks

길이 제한이 있으면 최종 문구를 프로젝트 검증 도구로 검사한다. 검증 도구가 없으면 제한에 쓰인 단위로 길이를 잰다. 길이가 제한을 벗어나면 문구를 수정한다. 수정한 문구를 다시 검사한다.

## Scripts

- [count-chars.ts](scripts/count-chars.ts): 글자 수를 확인할 때 실행한다.
  - `-n`: 글자 수만 출력한다.
