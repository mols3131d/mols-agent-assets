---
title: mise
description: mise의 프로젝트 설정, CLI 잠금, 최초 준비와 버전 갱신을 확인할 때 사용합니다.
---

# mise

mise는 개발 CLI의 설치·버전과 공통 task를 관리합니다. 설정·task는 [`mise.toml`](../../mise.toml), CLI 선택과 플랫폼 아티팩트는 [`mise.lock`](../../mise.lock)이 소유합니다. Python 인터프리터와 패키지는 [uv](uv.md)가 맡습니다.

## 기본 설정과 예외

- `task.run_auto_install = false`: task 시작 시 암묵적으로 설치하지 않습니다.
- `lockfile = true`: 검토한 CLI 선택을 잠금으로 재현합니다. 현재 CLI는 exact pin이며 설치는 `mise install --locked`를 사용합니다.
- 공통 환경에는 `PYTHONUTF8`을 선언합니다. PC별 PATH 등은 Git에서 제외된 `mise.local.toml`에 두고 기존 인증·전역 설정을 임의로 변경하지 않습니다.

npm CLI lock은 최상위 패키지 버전을 고정하며 전이 의존성 그래프까지 잠그는 것은 아닙니다. 공식 native 설정과 명령을 우선합니다.

## CLI Version Updates

후보의 호환성·보안·지원 수명을 검토한 후 버전 선언을 변경하고 `mise lock`으로 플랫폼 잠금을 갱신합니다. 변경된 manifest와 lock을 검토한 후 승인된 환경에서 설치와 필요한 검증을 수행합니다. 외부 Agent Asset revision은 별도로 관리합니다. [도구별 버전 정책](README.md#도구별-권장-정책)을 참고합니다.

## Setup, Update and Diagnosis

실제 설치는 [개발환경 정책](../development/development-environment.md)의 승인·격리 경계를 따릅니다. mise 자체는 [공식 설치 안내](https://mise.jdx.dev/getting-started.html)에 따라 준비하고 프로젝트 설정을 검토합니다. 승인 후 native 명령을 사용합니다.

```bash
mise install --locked
mise exec -- uv python install
mise exec -- uv sync --locked --all-groups --no-python-downloads
```

Python을 갱신할 때는 선언된 범위 안에서 `mise exec -- uv lock --upgrade`를 사용하고 lock diff를 검토합니다. 실행할 명령이 관리된 도구를 선택하는지 확인합니다. 이전 mise 버전에서 호스트 CLI fallback이 관찰된 적이 있으므로 잠금 옵션만으로 실행 경로를 보장하지 않습니다.

- `mise run check`: 도구 버전, mise Doctor, Lefthook 설정과 Biome 설정 검사.
- `mise run test`: 결정론적 테스트.
- `mise run format`: 저장소 전체 포맷. 변경 범위를 확인한 후 사용.
- `mise run rulesync-doctor`, `mise run rulesync-preview`: 재사용 workspace의 native 구조 검증·생성 미리보기.

## Installation Scope and Recovery

승인 범위 밖의 경로·설정·공유 설치본은 변경하지 않습니다. 오류가 나면 실행한 native 명령과 lock·작업 상태를 확인하고 필요한 부분만 복구합니다. 별도 bootstrap 실행기나 자동 복구 경로는 제공하지 않습니다.

## Optional Integrations

Rulesync dependency 설치·projection과 Git hook 설치는 별도 승인 범위입니다. [Rulesync](rulesync.md), [Lefthook](lefthook.md)의 운영 경계를 따릅니다.

## Shared and Local Environment

PC별 설정은 `mise.local.toml`에 두고, 필요성이 확인된 PATH와 기존 인증·상위 프로세스 환경을 보존합니다.

## Official Sources

- [Configuration](https://mise.jdx.dev/configuration.html)
- [Lockfile](https://mise.jdx.dev/dev-tools/mise-lock.html)
- [Backends](https://mise.jdx.dev/dev-tools/backends/)
- [Tasks](https://mise.jdx.dev/tasks/)
