---
description: Markdown 문서의 frontmatter 적용 범위와 필드 작성 기준을 확인할 때 사용합니다.
globs:
  - 'docs/**'
agentsmd:
  subprojectPath: auto
---

# Frontmatter

`docs/`의 일반 Markdown 문서에는 YAML frontmatter를 둡니다.

| 필드 | 요건 | 작성 기준 |
| --- | --- | --- |
| `description` | 필수 문자열 | 어떤 작업이나 판단에 이 문서를 찾는지 적습니다. 보통 한 문장이면 충분합니다. |
| `title` | 선택 문자열 | 문서의 제목을 적습니다. |

## Scope

- `baseline/` 아래 보관 기준본은 검증에서 제외합니다.
- `AGENTS.md`, `SKILL.md`, subagent 등 Agent Asset과 `__*__` 같은 시스템 자산은 각 자산의 메타데이터 규칙을 따릅니다. 자산을 설명하는 일반 문서에는 이 규칙을 적용합니다.
- `README.md`의 필드는 파일이 대표하는 디렉터리나 문서 묶음을 설명합니다. 문서 진입점의 목적과 구성은 [Entrypoint reference](../../src/rulesync/.rulesync/skills/mols-documentation/references/entrypoint.md)를 따릅니다.

`description`은 문서 선택에 쓰입니다. 적용 범위와 권한은 해당 문서와 상위 규칙이 정합니다.
