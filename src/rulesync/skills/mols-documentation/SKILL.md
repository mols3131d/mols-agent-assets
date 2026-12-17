---
name: mols-documentation
description: Writing human-readable documentation.
targets: ["*"]
---

- 작성자 설명 순서가 아니라 독자의 질문·판단·action 기준으로 범위와 구조를 정한다.
- AI Agent도 독자라면 탐색·추론 cost를 줄이되 사람 독자의 이해 품질을 지킨다.
- 사용자·project의 명시적 template, term, style, 문서 policy를 우선한다.
- 문서마다 책임을 최소 범위에 두고, 같은 rule은 단일 owner에만 정의한다. 다른 문서는 link와 짧은 맥락만 둔다.
- 사실·결정·근거·불확실성·현재 status를 구분한다. 확인하지 못한 사실·수치·판단을 만들지 않는다.
- 기존 문서를 고칠 때는 사실, 결정, 의미 있는 순서, ID, 인용, 필요한 불확실성, 고유 voice를 보존한다.
- 목적·결론·조건·제약·예외를 앞에 두고 세부 내용을 뒤에 확장한다. 절차서·reference는 실행 순서와 검색성을 우선한다.
- tool이나 code에서 생성 가능한 inventory는 수작업으로 복제하지 않는다. 탐색 장치·장식·visual은 실제 이득이 있을 때만 쓴다.
- code 예시와 command는 실행 가능하게 쓰거나 생략 부분과 placeholder를 명시한다.
- Markdown formatting, lint, frontmatter check, index 생성은 대상 repo의 tool과 계약을 따른다.

## References

- [Entrypoint](references/entrypoint.md) README, directory entrypoint, onboarding 첫 문서를 작성·개선할 때 읽는다.
- [Semantic Emojis](references/semantic-emojis.md) table·list에서 status, 위험, 판정, category를 emoji로 구분할 때 읽는다.
