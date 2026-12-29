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

`mise run sync`는 루트 `rulesync.jsonc`와 `rulesync.lock`에 따라 개발용 스킬을 설치합니다. Rulesync 설정에는 `rulesync`, 평가 작성·검토에는 `promptfoo-evals`, Provider 연결 점검에는 `promptfoo-provider-setup`을 사용합니다.

개발 중에는 `mols-*` 스킬의 전역 설치본을 사용합니다. 배포와 [LLM 평가](#llm-eval)에는 `src/rulesync/skills/`의 원본만 사용합니다.

이전 설치본이 있으면 `mise run sync` 후에도 프로젝트의 스킬이 남아 전역 설치본보다 먼저 선택될 수 있습니다.

1. `.rulesync/skills/.curated/`와 각 호스트의 프로젝트 스킬 경로에서 이전에 이 저장소로부터 설치한 `mols-*` 사본을 확인합니다.
2. 로컬 변경을 보관한 뒤 확인한 사본만 프로젝트 밖으로 옮깁니다.
3. `mise run sync` 후 프로젝트에 중복 사본이 없는지 확인합니다.

## Repository Layout

| Path | Role |
| --- | --- |
| `src/` | 재사용 Agent Asset 작성 원본 |
| `specs/` | 새 세션이 복구할 자산의 목적·주요 결정과 근거 |
| `evals/` | 에이전트 행동 명세와 공통 실행 설정 |
| `tests/` | Skill에 포함된 스크립트 등 코드의 동작과 회귀 검증 |
| `docs/` | 저장소 전체의 개발·사용·운영 문서 |
| `catalog/` | 재사용 템플릿 |

자산 개발은 [mols-agent-asset](../src/rulesync/skills/mols-agent-asset/SKILL.md)을 따릅니다. `specs/`, `evals/`, `tests/`는 대응하는 `src/` 상대 경로를 따릅니다. 패밀리 공통 자료는 공통 경로에 둡니다.

## LLM Eval

저장소 오너가 실행을 명시적으로 요청한 범위에서만 LLM Eval을 실행합니다. 기본 검사·Git 훅·CI·정기 작업에서 제외합니다.

응답 생성과 채점 모두 ChatGPT 요금제의 Codex 사용량을 소모합니다. Codex CLI에서 `codex login`으로 ChatGPT에 로그인하고 `codex login status`로 확인합니다. 이미 로그인했다면 다시 로그인할 필요가 없습니다.

Eval은 파일에 저장된 로그인(`$CODEX_HOME/auth.json`, 기본값 `~/.codex/auth.json`)만 임시 홈에 심볼릭 링크로 연결합니다. OS 키링에만 로그인 정보가 있으면 실행을 중단합니다. `OPENAI_API_KEY`, `CODEX_API_KEY`, 프로젝트의 `.env`는 사용하지 않습니다.

- `mise run eval <skill> [start:end]`에서 범위를 생략하면 해당 Skill의 모든 사례를 실행합니다.
- `mise run eval mols-rpi 0:1`은 [첫 사례](../evals/rulesync/skills/mols-rpi/tests.yaml)만 실행합니다. 번호는 0부터 시작하며 끝 번호는 제외합니다.
- 지정한 범위에 사례가 없어도 정상 종료할 수 있으므로 `Results`의 실행 건수를 요청 범위와 대조합니다.

mise가 `EVAL_SKILL`에 대상 이름을, `EVAL_DIR`에 임시 디렉터리 경로를 설정합니다. [Promptfoo 설정](../evals/promptfooconfig.yaml)은 `file://`로 선택한 스위트의 프롬프트와 테스트를 읽습니다.

Codex SDK의 `gpt-6-luna`가 저장소의 Skill과 선택한 스위트의 `fixtures/`가 있는 임시 작업 공간에서 응답합니다. `gpt-6.2-sol`은 별도 작업 공간에서 `llm-rubric`으로 응답을 채점합니다. Promptfoo는 결과를 로컬에 저장합니다.

`skill-used`와 `not-skill-used`는 성공한 명령에 나타난 `SKILL.md` 경로로 사용 여부를 추정합니다. 경로를 감지하지 못해도 `not-skill-used`는 통과합니다.

### Adding a Suite

`evals/rulesync/skills/<skill>/`에 다음 파일을 둡니다.

- [prompt.txt](../evals/rulesync/skills/mols-rpi/prompt.txt)의 `{{request}}`에 각 사례의 `vars.request`가 들어갑니다.
- [tests.yaml](../evals/rulesync/skills/mols-rpi/tests.yaml)은 최상위 YAML 목록으로 작성합니다. 각 사례에 스위트 안에서 구별되는 `description`, `vars.request`, `assert`를 지정합니다.
- 파일을 읽는 사례는 [fixtures/](../evals/rulesync/skills/mols-code-review-simplicity/fixtures/)에 자료를 둡니다.

공통 `rubricPrompt`는 요청 원문과 모델 답변, 채점 기준을 분리해 전달합니다. 채점기는 응답자가 읽은 파일을 자동으로 받지 않습니다. 판단에 필요한 사실과 정답·오답을 가르는 조건을 `llm-rubric`에 명시합니다. 스킬 선택을 검사할 때는 사용 기록과 함께 답변의 행동도 확인합니다.

Promptfoo CLI가 설치되어 있으면 `evals/`에서 `EVAL_SKILL=mols-rpi promptfoo validate config`로 모델 호출 없이 설정을 확인할 수 있습니다. 실제 평가는 저장소 루트에서 `mise run eval <skill>`로 실행합니다.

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
