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
- 별도 기준이 없으면 Google 스타일을 쓴다.

## Content

- 호출자 관점에서 작성한다.
- 구현을 읽지 않고도 올바르게 사용할 수 있도록 작성한다.
- 이름, 시그니처, 타입 힌트로 알 수 없는 정보를 제공한다.
- 사용에 영향을 주는 제약, 부작용, 예외를 설명한다.
- 사용과 무관한 구현 세부 사항은 생략한다.
- 확인되지 않은 동작을 단정하지 않는다.

## Brevity

- 첫 문장만으로 대상의 역할을 이해할 수 있게 쓴다.
- 한 줄로 충분하면 본문을 생략한다.
- 필요한 섹션만 작성한다.
- 상속한 문서는 중복하지 않고 달라진 동작만 설명한다.
- 문서화 의무가 없고 사용법이 자명하면 독스트링을 생략한다.

## Compatibility

- 문서 생성기와 에이전트 도구가 사용하는 정보를 유지한다.
- 동작이 변경되면 관련 독스트링도 갱신한다.
