# Lefthook Installation

## Configuration Resolution

- 지원 설정 경로 중 프로젝트 정본을 찾는다. 여러 설정 파일을 병렬 생성하지 않는다.
- `extends`, `remotes`, `lefthook-local.*` 있으면 병합 결과를 `lefthook dump`로 확인한다. remote 출처·ref와 적용할 명령 확인 후 실행한다.
- `dump`와 `validate`는 로컬 cache의 remote 설정만 읽는다. cache 부재·노후로 원격 설정 적용 여부가 불명확하면 job 미정의로 단정하지 않는다. 조회·리뷰 중 승인 없이 fetch하지 않는다.

## Hook Registration

1. `git rev-parse --show-toplevel`, `git rev-parse --git-path hooks`, `git config --show-origin --get core.hooksPath`로 저장소와 hook 경로를 확인한다. Worktree는 `.git/hooks`가 작업 디렉터리에 직접 있다고 가정하지 않는다.
2. `lefthook check-install`로 설정과 설치 기록의 동기화 여부를 확인한다. 2.3.2에서는 설정 시각이나 체크섬이 기록과 일치하면 활성 훅 파일이 없어도 성공할 수 있다. 명령을 지원하지 않으면 해당 버전의 공식 문서를 확인한다.
3. 명령 지원 여부나 결과와 관계없이 Git이 사용하는 경로에서 대상 훅 파일의 존재, 실행 권한과 관리 주체를 확인한다. 등록 상태만 조회하면 여기서 마친다.
4. 프로젝트 setup, `lefthook install`, `run`의 자동 설치 전에 훅별로 교체 시 빠질 검사와 승인 범위를 확인한다. 기본 경로에서는 `--force` 없이도 다른 관리자의 훅이 `.old`로 옮겨져 교체될 수 있다. 별도 `core.hooksPath`나 기존 `.old` 때문에 교체가 거부되는 경우와 구분한다.
5. 승인 없이 기존 훅을 교체하거나 `--force`, `--reset-hooks-path`를 사용하지 않는다.
6. 설치가 필요하면 프로젝트의 기존 setup 절차를 우선한다. 설치 정책에 따라 `lefthook install`을 실행하면 훅 파일이 바뀐다. 설정이 없으면 설정 파일도 생성된다.
7. 설치 후 동기화 기록과 활성 훅 파일을 다시 확인한다. job 성공은 허용된 범위에서 실제 실행 결과로 확인한다.

등록된 hook은 실행 시 설정을 다시 읽으므로 명령 수정만으로 매번 재설치할 필요 없다. 새 hook 추가 또는 등록 상태 변경 시 등록 상태를 확인한다.

## Execution Environment

- Git hook의 PATH, 작업 디렉터리, shell은 수동 실행 환경과 다를 수 있다. 의존 도구를 못 찾으면 프로젝트에 선언된 실행 환경을 먼저 확인한다.
- `ai` 통합은 Git event와 별개인 beta 기능이다. 기존 설정에 있으면 공식 문서에서 설치 시 수정되는 에이전트 설정과 다른 설정 관리 도구의 소유권 충돌을 확인한다.

## Official References

- [Install](https://lefthook.dev/usage/commands/install/), [check-install](https://lefthook.dev/usage/commands/check-install/)
- [2.3.2 synchronization](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/command/install.go) · [Hook replacement](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/command/lefthook.go)
- [Extends](https://lefthook.dev/configuration/extends/), [Remotes](https://lefthook.dev/configuration/remotes/), [Refetch frequency](https://lefthook.dev/configuration/refetch_frequency/)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Installing specific hooks](https://lefthook.dev/usage/commands/install/#installing-specific-hooks)
- [AI integration](https://lefthook.dev/configuration/ai/) · [Supported providers](https://lefthook.dev/configuration/ai/#supported-providers)
