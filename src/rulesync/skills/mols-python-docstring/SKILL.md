---
name: mols-python-docstring
description: >-
  Apply mols’s preferences only to explicit Python docstring requests
  when the project has no applicable rules or conventions.
  Exclude general coding, code comments, and documentation writing.
targets: ["*"]
---

# Python Docstrings

- 프로젝트 독스트링 규칙·관행 우선한다.
- 별도 기준 없으면 Google 스타일 쓴다.

## Content

- 호출자 관점에서 쓴다.
- 구현 안 읽어도 올바르게 쓰도록 작성한다.
- 이름, 시그니처, 타입 힌트로 모르는 정보 제공한다.
- 사용에 영향 주는 제약, 부작용, 예외 설명한다.
- 사용과 무관한 구현 세부 사항 생략한다.
- 미확인 동작 단정하지 않는다.

## Brevity

- 첫 문장만으로 역할 드러낸다.
- 한 줄로 충분하면 본문 생략한다.
- 필요한 섹션만 쓴다.
- 상속 문서 중복 없이 달라진 동작만 설명한다.
- 문서화 의무 없고 사용법 자명하면 독스트링 생략한다.

## Compatibility

- 문서 생성기·에이전트 도구가 쓰는 정보 유지한다.
- 동작 바뀌면 관련 독스트링도 갱신한다.
