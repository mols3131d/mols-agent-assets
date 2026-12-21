# Lefthook Installation

## Configuration Resolution

- 지원 설정 경로 중 프로젝트에서 사용하는 정본을 찾는다. 여러 설정 파일을 병렬로 새로 만들지 않는다.
- `extends`, `remotes`, `lefthook-local.*`가 있으면 병합 결과를 `lefthook dump`로 확인한다. remote의 출처·ref와 적용될 명령을 확인한 뒤 실행한다.
- 설정 검사나 실행 과정에서도 remote config를 가져올 수 있다. 읽기 전용 요청에서는 허용되지 않은 fetch를 실행하지 않는다. fetch에 실패하면 기존 cache를 사용하거나 remote가 무시될 수 있으므로 실제 적용 여부를 확인한다.

## Hook Registration

1. `git rev-parse --show-toplevel`, `git rev-parse --git-path hooks`, `git config --show-origin --get core.hooksPath`로 저장소와 hook 경로를 확인한다. Worktree는 `.git/hooks`가 해당 작업 디렉터리에 직접 있다고 가정하지 않는다.
2. `lefthook check-install`로 설치·동기화 상태를 검사한다. 현재 버전에서 지원하지 않으면 버전별 공식 문서와 실제 hook 경로를 확인한다.
3. 기존 설치 정책에 따라 필요한 경우에만 `lefthook install`을 실행한다. Lefthook이 없거나 hook 설치가 필요한 경우 프로젝트의 기존 setup 경로를 먼저 사용한다. 설치는 단순 검증과 달리 hook 파일을 수정하며 설정이 없으면 설정 파일을 생성한다.
4. `core.hooksPath` 또는 다른 hook manager와 충돌하면 기존 소유자와 영향을 확인한다. 승인 없이 `--force`, `--reset-hooks-path`를 사용하거나 공유 hook을 덮어쓰지 않는다.
5. 설치 후 `lefthook check-install`과 필요한 실제 실행 결과로 확인한다. 설치 확인만으로 job이 성공한다고 판단하지 않는다.

기존 등록 hook의 설정은 실행 시 다시 읽히므로 명령 수정만으로 일률적인 재설치가 필요하지 않다. 새 hook을 추가하거나 등록 상태가 달라졌다면 등록 상태를 확인한다.

## Execution Environment

- Git hook의 PATH, 작업 디렉터리, shell이 수동 실행 환경과 다를 수 있다. 의존 도구를 찾지 못하면 프로젝트의 선언된 실행 환경을 먼저 확인한다.
- `ai` 통합은 Git event와 별개의 beta 기능이다. 기존 설정에 있다면 공식 문서에서 설치 시 수정되는 에이전트 설정과 다른 설정 관리 도구의 소유권 충돌을 확인한다.

## Official References

- [Install](https://lefthook.dev/usage/commands/install/), [check-install](https://lefthook.dev/usage/commands/check-install/)
- [Extends](https://lefthook.dev/configuration/extends/), [Remotes](https://lefthook.dev/configuration/remotes/), [Refetch frequency](https://lefthook.dev/configuration/refetch_frequency/)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Installing specific hooks](https://lefthook.dev/usage/commands/install/#installing-specific-hooks)
- [AI integration](https://lefthook.dev/configuration/ai/) · [Supported providers](https://lefthook.dev/configuration/ai/#supported-providers)
