---
name: mols-documentation
description: Writing human-readable documentation.
targets: ["*"]
---

- 작성자 설명 순서 대신 독자 질문·판단·action 기준으로 범위·구조 정한다.
- AI Agent도 독자면 탐색·추론 cost 줄이되 사람 독자 이해 품질 지킨다.
- 사용자·project 명시적 template, term, style, 문서 policy 우선한다.
- 문서별 책임 최소화하고 같은 rule은 단일 owner에만 정의한다. 다른 문서엔 link·짧은 맥락만 둔다.
- 사실·결정·근거·불확실성·현재 status 구분한다. 미확인 사실·수치·판단 만들지 않는다.
- 기존 문서 수정 시 사실·결정·의미 있는 순서·ID·인용·필요한 불확실성·고유 voice 보존한다.
- 목적·결론·조건·제약·예외 앞에 두고 세부 내용 뒤에 확장한다. 절차서·reference는 실행 순서·검색성 우선한다.
- tool·code로 생성 가능한 inventory 수작업 복제하지 않는다. 탐색 장치·장식·visual은 실익 있을 때만 쓴다.
- code 예시·command는 실행 가능하게 쓰거나 생략 부분·placeholder 명시한다.
- Markdown formatting, lint, frontmatter check, index 생성은 대상 repo tool·계약 따른다.

## References

- [Entrypoint](references/entrypoint.md) README, directory entrypoint, onboarding 첫 문서 작성·개선 시 읽는다.
- [Semantic Emojis](references/semantic-emojis.md) table·list에서 status·위험·판정·category를 emoji로 구분할 때 읽는다.
