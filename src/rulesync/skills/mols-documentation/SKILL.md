---
name: mols-documentation
description: Writing human-readable documentation.
targets: ["*"]
---

- 범위와 구조는 작성자의 설명 순서보다 독자의 질문·판단·행동에 맞춘다.
- AI Agent도 독자면 사람의 이해도를 유지하며 탐색·추론 비용을 줄인다.
- 사용자·프로젝트가 지정한 양식·용어·스타일·문서 정책이 우선이다.
- 문서별 책임을 최소화한다. 규칙은 정본에만, 다른 문서엔 링크와 짧은 설명만 둔다.
- 사실·결정·근거·불확실성·현황을 구분한다. 미확인 사실·수치·판단은 만들지 않는다.
- 수정 시 사실·결정·의미 있는 순서·ID·인용·필요한 불확실성·문체를 보존한다.
- 세부 내용은 목적·결론·조건·제약·예외 뒤에 둔다. 절차서·reference는 실행 순서와 검색성을 우선한다.
- 도구·코드로 생성 가능한 목록은 수작업으로 복제하지 않는다. 유용한 탐색 장치·장식·시각 자료만 쓴다.
- 코드 예시·명령은 실행 가능하게 쓰거나 생략한 부분과 placeholder를 밝힌다.
- Markdown formatting, lint, frontmatter 검사, index 생성은 저장소 도구·계약을 따른다.

## References

- [Entrypoint](references/entrypoint.md) — README, directory entrypoint, onboarding 첫 문서 작성·개선 시
- [Semantic Emojis](references/semantic-emojis.md) — 표·목록에서 상태·위험·판정·범주별 emoji 사용 시
