---
description: 저장소의 개발 환경 설정, 검증 및 유지보수 방법을 안내합니다.
---

# Development

## Tasks

| Task | Role |
| --- | --- |
| `mise run setup` | 초기 환경 구성·Git Hook 설치 |
| `mise run update` | 도구·의존성·루트 소비 자산 갱신 |
| `mise run sync` | 도구 설치·Lockfile 기반 의존성 및 루트 소비 자산 동기화 |
| `mise run format` | 전체 포맷팅·안전한 Auto-fix |
| `mise run check` | 설정·Python Lockfile·자산 검증 |

커밋 시 `lefthook.yml`이 staged 파일의 포맷팅·Auto-fix·재스테이징을 처리합니다.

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

CLI 도구는 mise, Python 환경·의존성은 uv로 관리합니다. CLI 도구는 `mise.toml`의 버전 지정으로 설치하고 별도의 mise Lockfile을 유지하지 않습니다.

## Codex Permissions

`.rulesync/permissions.jsonc`에서 프로젝트의 Codex 권한을 관리합니다. `rulesync generate`는 `.codex/config.toml`에 `rulesync` 권한 프로필을 생성합니다.

- `approval_policy = "never"`: 사용자 승인 요청 없이 실행합니다.
- `base_permission_profile = ":workspace"`: 워크스페이스 쓰기 권한을 기본값으로 사용합니다.
- `webfetch: { "*": "allow" }`: 생성된 권한 프로필의 네트워크 접근을 허용합니다.
- 모델, 추론 강도, 서비스 티어, `features.memories`는 Rulesync 권한 관리 범위 밖이며 Codex 설정에서 별도로 관리합니다.
- 전역 Codex 설정은 변경하지 않습니다. 네트워크 접근 및 파일 쓰기는 Codex 실행 환경의 별도 제한을 따릅니다.

Reference: [Rulesync permissions](https://rulesync.dyoshikawa.com/reference/file-formats.html#rulesync-permissions-jsonc).

## Git (VCS)

- Branch 형식은 `<owner>/<type>/<topic>`입니다.
- Commit message는 [`.gitmessage`](/.gitmessage)를 따릅니다.

## GitHub

- GitHub 네이티브 기능을 우선하며 메타데이터·관계·상태를 본문에 중복하지 않습니다.
- 저장소의 템플릿과 메타데이터 체계를 따릅니다.
- Review는 네이티브 Review로, 변경 위치별 지적은 inline comment로 남깁니다.
