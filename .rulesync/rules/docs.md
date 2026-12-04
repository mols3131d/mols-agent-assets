---
description: Markdown 문서의 frontmatter 적용 범위와 필드 작성 기준을 확인할 때 사용합니다.
globs:
  - 'docs/**'
agentsmd:
  subprojectPath: auto
---

- `README.md`의 필드는 대표하는 디렉터리나 문서 묶음을 설명합니다.

## Frontmatter

일반 Markdown 문서에는 YAML frontmatter를 둡니다.

| Field | Required | Description |
| --- | --- | --- |
| `description` | ✅ | 어떤 작업이나 판단에 이 문서를 찾는지 적습니다. 보통 한 문장이면 충분합니다. |
| `title` | ❌ | 문서의 제목을 적습니다. |
