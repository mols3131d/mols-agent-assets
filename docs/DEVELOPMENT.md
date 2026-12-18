---
description: 저장소의 개발 환경 설정, 검증 및 유지보수 방법을 안내합니다.
---

# Development

## Tasks

| Task | Role |
| --- | --- |
| `mise run setup` | 초기 환경 구성·Git Hook 설치 |
| `mise run update` | 도구·의존성·루트 소비 자산 갱신 |
| `mise run sync` | Lockfile 기반 환경·루트 소비 자산 동기화 |
| `mise run generate-root-assets` | 현재 체크아웃과 설치된 외부 의존성에서 루트 자산 생성 |
| `mise run format` | 전체 포맷팅·안전한 Auto-fix |
| `mise run check` | 설정·Lockfile 검증 |

커밋 시 `lefthook.yml`이 staged 파일의 포맷팅·Auto-fix·재스테이징을 처리합니다.

## Project Skills

루트에서 사용할 스킬은 [준비 스크립트](../scripts/prepare-root-skills.ts)의 `localSkills`에서 선택합니다. `mise run generate-root-assets`는 현재 체크아웃의 [스킬 원본](../src/rulesync/skills/)을 사용하므로 배포 전에 변경 사항을 확인할 수 있습니다.

| Task | Skills |
| --- | --- |
| 에이전트 자산 설계·검토, 선택 설명과 지침 작성 | `mols-agent-asset`, `mols-blurb`, `mols-stl` |
| 개발 문서와 재사용 템플릿 작성 | `mols-documentation`, `mols-documentation-template` |
| 스크립트와 PR의 코드 검토 | `mols-code-review` |
| 독립 리뷰 조율과 리뷰 의견 수용 판단 | `mols-code-review-multi-perspective`, `mols-code-review-response` |

생성 전에 선택한 스킬과 폐기된 `mols-agent-asset-review`의 이전 외부 캐시를 제거합니다. 외부 스킬 `rulesync`의 버전은 `rulesync.lock`으로 고정합니다.

## Repository Layout

| Path | Role |
| --- | --- |
| `src/` | 재사용 Agent Asset 작성 원본 |
| `specs/` | 자산별 개발 문서(필요 시 `prd.md`, `spec.md` 순으로 추가) |
| `tests/` | 자산 및 스크립트 검증 구현 |
| `docs/` | 저장소 전체의 개발·사용·운영 문서 |
| `catalog/` | 재사용 패턴·템플릿 |

- `tests/`와 `specs/`는 대응하는 `src/` 상대 경로를 미러링합니다.
  - 과도한 중복이 발생하면 공통 경로로 통합할 수 있습니다.
- `specs/`의 개발 문서에는 공통 사항을 적지 않습니다.
- `prd.md`에는 순수한 요구사항만 둡니다.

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

CLI 도구는 mise, Python 환경·의존성은 uv로 관리합니다.

## Git (VCS)

- Branch 형식은 `<owner>/<type>/<topic>`입니다.
- Commit message는 [`.gitmessage`](/.gitmessage)를 따릅니다.

## GitHub

- GitHub 네이티브 기능을 우선하며 메타데이터·관계·상태를 본문에 중복하지 않습니다.
- 저장소의 템플릿과 메타데이터 체계를 따릅니다.
- Review는 네이티브 Review로, 변경 위치별 지적은 inline comment로 남깁니다.
