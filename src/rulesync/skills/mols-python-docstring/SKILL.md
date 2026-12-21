---
name: mols-python-docstring
description: >-
  Apply mols’s preferences only to explicit Python docstring requests
  when the project has no applicable rules or conventions.
  Exclude general coding, code comments, and documentation writing.
targets: ["*"]
---

# Python Docstrings

- 프로젝트의 독스트링 규칙과 관행을 우선한다.
- 적용할 규칙과 관행이 모두 없으면 Google 스타일을 쓴다.
- 호출자가 API를 올바르게 사용하는 데 필요한 정보만 적는다.
- 공개 API와 Protocol에는 호출자가 지켜야 할 조건과 기대할 수 있는 동작을 명시한다.
- 문서 생성기나 에이전트 도구가 독스트링을 읽으면 해당 도구에 필요한 설명과 필드를 유지한다.
- 독스트링이 필수가 아니고 이름과 타입 힌트만으로 사용법이 분명하면 독스트링을 생략한다.
- 첫 줄에 호출자가 기대할 결과를 요약한다.
- 한 줄로 충분하면 본문을 생략한다.
- 본문에는 필요한 섹션만 둔다.
- 입력 단위, 시간 범위의 경계, 순서 보장, 부작용, 예외 조건 중 호출자의 판단에 영향을 주는 정보만 보충한다.
- 시그니처와 타입 힌트를 반복하지 않는다.
- 구현 단계를 나열하지 않는다.
- 독스트링의 내용을 명세, 테스트, 구현과 대조한다.
- 근거가 서로 다르면 차이를 알린다.
- 확인되지 않은 동작을 보장한다고 쓰지 않는다.
