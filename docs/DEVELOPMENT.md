---
description: 저장소의 개발 환경 설정, 검증 및 유지보수 방법을 안내합니다.
---

# Development

## Setup

```bash
mise install --locked
mise exec -- lefthook install
mise exec -- uv python install
mise exec -- uv sync --locked --all-groups --no-python-downloads
```

## Git hooks

`mise exec -- lefthook install` installs the repository's Lefthook-managed Git hooks. The pre-commit hook formats staged files, applies safe lint fixes, and stages the results. Repository-wide configuration checks run separately in PR Gate.

## Update

```bash
mise upgrade
mise exec -- uv sync --upgrade --all-groups
mise exec -- rulesync install --update
mise exec -- rulesync generate
mise exec -- rulesync gitignore
```

## Verification

```bash
mise run check
mise run test
```

## Formatting

```bash
mise run format
```

### Format Tools

| File Type | Tool |
| --- | --- |
| Python | Ruff |
| Markdown | rumdl |
| TOML | Tombi |
| JSON·JSONC·JavaScript·TypeScript | Biome |

## Agent Asset Naming

- 충돌 방지와 관리에 충분한 가장 짧은 이름을 씁니다.

```text
[<source>-][<family>-][<domain>-][<subdomain>-]<name>[-<extension>]...
```

| Segment | 의미 |
| --- | --- |
| `source` | 출처·범위 |
| `family` | 함께 관리하는 자산군 |
| `domain` / `subdomain` | 넓은 문제 영역 / 필요한 경우의 세부 영역 |
| `name` | 핵심 기능·역할 (필수) |
| `extension` | 같은 자산의 구분되는 특수화 (반복 가능) |

## Package management

- `mise`가 주로 담당한다. `uv`는 `Python` 관련을 담당한다.

## Git (VCS)

- Branch 형식은 `<owner>/<type>/<topic>`입니다.
- Commit message는 [`.gitmessage`](/.gitmessage)를 따릅니다.

## GitHub

- GitHub 네이티브 기능을 우선하며 메타데이터·관계·상태를 본문에 중복하지 않습니다.
- 저장소의 템플릿과 메타데이터 체계를 따릅니다.
- Review는 네이티브 Review로, 변경 위치별 지적은 inline comment로 남깁니다.
