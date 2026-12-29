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
| `mise exec -- node --test` | Node.js 스크립트 회귀 테스트 |

커밋 시 `lefthook.yml`이 staged 파일의 포맷팅·Auto-fix·재스테이징을 처리합니다.

## PR Gate

`main` 대상 PR은 Draft 여부와 관계없이 PR 전체의 변경 경로로 검사 범위를 정합니다.

- 루트 `README.md`, `docs/` 직속 또는 `specs/` 아래 Markdown, GitHub PR·Issue·Discussion 템플릿만 변경하면 도구 설치와 검사를 생략합니다.
- `src/rulesync/` 아래 Markdown만 변경하거나 위 문서와 함께 변경하면 Node와 Rulesync를 설치하고 두 가지 자산 생성 dry-run을 실행합니다.
- 그 외에는 루트 자산 생성, 변경 여부 확인, `mise run check`와 두 dry-run을 모두 실행합니다. `AGENTS.md`, 실행 권한 변경, 심볼릭 링크 또는 변경 범위를 확인할 수 없는 경우도 여기에 포함됩니다.

## Local Skills

루트 `rulesync.jsonc`의 `sources`에서는 `dyoshikawa/rulesync`의 `rulesync` 스킬만 설치합니다. 이 저장소의 `mols-*` 스킬은 전역 설치본을 사용합니다. 배포할 원본은 `src/rulesync/skills/`에서 관리합니다.

이전 설치본이 있으면 `mise run sync` 후에도 프로젝트의 스킬이 남아 전역 설치본보다 먼저 선택될 수 있습니다.

1. `.rulesync/skills/.curated/`와 각 호스트의 프로젝트 스킬 경로에서 이전에 이 저장소로부터 설치한 `mols-*` 사본을 확인합니다.
2. 로컬 변경을 보관한 뒤 확인한 사본만 프로젝트 밖으로 옮깁니다.
3. `mise run sync` 후 프로젝트에 중복 사본이 없는지 확인합니다.

## Repository Layout

| Path | Role |
| --- | --- |
| `src/` | 재사용 Agent Asset 작성 원본 |
| `specs/` | 새 세션이 복구할 자산의 목적·주요 결정과 근거 |
| `eval/` | 에이전트 행동 명세와 공통 실행 설정 |
| `tests/` | Skill에 포함된 스크립트 등 코드의 동작과 회귀 검증 |
| `docs/` | 저장소 전체의 개발·사용·운영 문서 |
| `catalog/` | 재사용 템플릿 |

자산 개발은 [mols-agent-asset](../src/rulesync/skills/mols-agent-asset/SKILL.md)을 따릅니다. `specs/`, `eval/`, `tests/`는 대응하는 `src/` 상대 경로를 따릅니다. 패밀리 공통 자료는 공통 경로에 둡니다.

## LLM Eval

저장소 오너가 실행을 명시적으로 요청한 범위에서만 LLM Eval을 실행합니다. 기본 검사·Git 훅·CI·정기 작업에서 제외합니다.

실행하려면 `OPENAI_API_KEY`가 필요합니다. OpenAI API 요금이 발생하며 Promptfoo는 결과를 로컬에 저장합니다.

- `mise run eval <skill> [start:end]`에서 범위를 생략하면 해당 Skill의 `eval.yaml` 전체를 실행합니다.
- `mise run eval mols-rpi 0:1`은 [첫 사례](../eval/rulesync/skills/mols-rpi/eval.yaml)만 실행합니다. 번호는 0부터 시작하며 끝 번호는 제외합니다.
- 지정한 범위에 사례가 없어도 정상 종료할 수 있으므로 `Results`의 실행 건수를 요청 범위와 대조합니다.

[Promptfoo 설정](../eval/openai.yaml)에 따라 Codex SDK의 `gpt-6-luna`가 임시 작업 공간에서 저장소의 Skill을 선택해 응답합니다. `gpt-6.2-sol`은 `llm-rubric`으로 응답을 채점합니다.

`skill-used`와 `not-skill-used`는 성공한 명령에 나타난 `SKILL.md` 경로로 사용 여부를 추정합니다. 경로를 감지하지 못해도 `not-skill-used`는 통과합니다.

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

## Git (VCS)

- Branch 형식은 `<owner>/<type>/<topic>`입니다.
- Commit message는 [`.gitmessage`](/.gitmessage)를 따릅니다.

## GitHub

- GitHub 네이티브 기능을 우선하며 메타데이터·관계·상태를 본문에 중복하지 않습니다.
- 저장소의 템플릿과 메타데이터 체계를 따릅니다.
- Review는 네이티브 Review로, 변경 위치별 지적은 inline comment로 남깁니다.
