---
name: mols-python-docstring
description: >-
  Apply mols's preferences only when the task specifically concerns Python
  docstrings and the project has no Python docstring rules. Do not invoke for
  general coding, code comments, or documentation writing.
targets: ["*"]
---

# Python Docstrings

- 프로젝트의 문서화 규칙과 기존 형식을 따른다. 기준이 없으면 Google 스타일을 쓴다.
- 공개 API와 Protocol은 호출자가 올바르게 사용하는 데 필요한 계약을 우선 적는다.
- 이름과 타입 힌트만으로 사용법이 분명하고 문서화 의무가 없으면 docstring을 생략한다.
- 문서 생성기나 에이전트 도구가 docstring을 읽으면 해당 도구에 필요한 설명과 필드를 유지한다.
- 첫 줄에 호출자가 기대할 결과를 요약한다. 한 줄로 충분하면 본문을 생략한다.
- 입력 단위, 시간 범위의 경계, 순서 보장, 부작용, 예외 조건 중 호출자의 판단에 영향을 주는 정보만 보충한다.
- 필요한 섹션만 쓴다. 시그니처와 타입 힌트를 반복하거나 구현 단계를 나열하지 않는다.
- 명세, 테스트, 구현을 대조한다. 근거가 충돌하면 차이를 알리고 확인되지 않은 동작을 보장으로 적지 않는다.
