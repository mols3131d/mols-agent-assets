---
description: 저장소의 개발 환경 설정, 검증 및 유지보수 방법을 안내합니다.
---

# Development

## Tasks

| Task | Role |
| --- | --- |
| `mise run setup` | 초기 개발 환경 동기화 및 Git Hook 설치 |
| `mise run update` | 프로젝트 도구·의존성·외부 자산 및 Lockfile 갱신 |
| `mise run sync` | Lockfile 기준 개발 환경 및 외부 자산 동기화 |
| `mise run format` | 저장소 전체 포맷팅 및 안전한 Auto-fix (수동 실행) |
| `mise run check` | 설정 및 Lockfile 검증 |
| `mise run test` | 테스트 실행 |

`setup`은 최초 clone 후 실행합니다. `sync`는 Lockfile을 갱신하지 않으며, `update`는 명시적으로 버전을 갱신할 때 실행합니다. Rulesync는 저장소 루트의 소비 자산을 설치·생성합니다.

## Git hooks

지원 대상 staged 파일의 포맷팅·안전한 lint fix·재스테이징은 [`lefthook.yml`](/lefthook.yml)의 pre-commit Hook이 자동 처리하므로 커밋 전 `format`을 별도로 실행할 필요가 없습니다. 저장소 전체 설정 검증은 PR Gate에서 수행합니다.

## Formatting

### Format Tools

| File Type | Tool |
| --- | --- |
| Python | Ruff |
| Markdown | rumdl |
| TOML | Tombi |
| JSON·JSONC·JavaScript·TypeScript | Biome |

## Repository Layout

| Path | Role |
| --- | --- |
| `src/` | 재사용 Agent Asset 작성 원본 |
| `specs/` | 자산별 요구사항(`prd.md`)·설계 명세(`spec.md`) |
| `tests/` | 자산 및 스크립트 검증 구현 |
| `docs/` | 저장소 전체의 개발·사용·운영 문서 |
| `catalog/` | 재사용 패턴·템플릿 |

- `tests/`와 `specs/`는 대응하는 `src/` 상대 경로를 미러링합니다.
  - 과도한 중복이 발생하면 공통 경로로 통합할 수 있습니다.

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
