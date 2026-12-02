# Development

## Tests

```bash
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
- Commit message는 [`.gitmessage`](../.gitmessage)를 따릅니다.
