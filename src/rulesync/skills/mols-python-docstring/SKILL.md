---
name: mols-python-docstring
description: >-
  Apply mols’s preferences only to explicit Python docstring requests
  when the project has no applicable rules or conventions.
  Exclude general coding, code comments, and documentation writing.
targets: ["*"]
---

# Python Docstrings

- 프로젝트 독스트링 규칙·관행을 따른다. 없으면 Google 스타일을 쓴다.

## Content

- 구현을 몰라도 바르게 쓰도록 호출자 관점에서 설명한다.
- 이름·시그니처·타입 힌트로 알 수 없는 정보를 쓴다.
- 사용에 영향을 주는 제약·부작용·예외를 설명한다.
- 사용과 무관한 구현 세부 사항은 뺀다.
- 미확인 동작은 단정하지 않는다.

## Brevity

- 첫 문장만으로 역할을 밝힌다.
- 한 줄로 충분하면 본문을 생략한다.
- 필요한 섹션만 쓴다.
- 상속 문서와 중복 없이 바뀐 동작만 설명한다.
- 문서화 의무가 없고 사용법이 자명하면 독스트링을 생략한다.

## Compatibility

- 문서 생성기·에이전트 도구가 쓰는 정보를 유지한다.
- 동작 변경 시 관련 독스트링도 갱신한다.
