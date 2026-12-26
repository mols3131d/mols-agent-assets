# Lefthook Installation

## Configuration Resolution

- 지원 경로에서 프로젝트의 설정 정본을 찾는다. 설정 파일을 여러 개 병렬로 만들지 않는다.
- `extends`, `remotes`, `lefthook-local.*`이 있으면 `lefthook dump`로 병합 결과를 본다. 실행 전 remote 출처·ref와 적용할 명령을 확인한다.
- `dump`와 `validate`는 로컬 cache의 remote 설정만 읽는다. cache 부재·노후로 원격 설정 적용 여부가 불분명하면 job이 없다고 단정하지 않는다. 조회·리뷰 중 승인 없이 fetch하지 않는다.

## Hook Registration

1. `git rev-parse --show-toplevel`, `git rev-parse --git-path hooks`, `git config --show-origin --get core.hooksPath`로 저장소와 hook 경로를 확인한다. Worktree에서는 작업 디렉터리에 `.git/hooks`가 있다고 가정하지 않는다.
2. `lefthook check-install`로 설정과 설치 기록의 동기화를 확인한다. 2.3.2에서는 설정 시각이나 체크섬만 맞아도 활성 훅 파일 없이 성공할 수 있다. 명령을 지원하지 않으면 해당 버전의 공식 문서를 본다.
3. 명령 지원 여부나 결과와 무관하게 Git이 쓰는 경로에서 훅 파일의 존재·실행 권한·관리 주체를 확인한다. 등록 조회만 요청받으면 여기서 멈춘다.
4. 프로젝트 setup, `lefthook install`, `run`의 자동 설치 전 훅별로 교체 시 빠질 검사와 승인 범위를 확인한다. 기본 경로에서는 `--force` 없이도 다른 관리자의 훅이 `.old`로 옮겨져 교체될 수 있다. 별도 `core.hooksPath`나 기존 `.old`로 교체가 거부되는 경우와 구분한다.
5. 승인 없이 기존 훅을 교체하거나 `--force`, `--reset-hooks-path`를 쓰지 않는다.
6. 설치가 필요하면 프로젝트의 기존 setup을 우선한다. 설치 정책에 따라 `lefthook install`을 실행하면 훅 파일이 바뀐다. 설정이 없으면 설정 파일도 생긴다.
7. 설치 후 동기화 기록과 활성 훅 파일을 다시 확인한다. job 성공은 허용 범위 내 실제 실행 결과로 판단한다.

등록된 hook은 실행 시 설정을 다시 읽어 명령만 바뀌면 재설치할 필요가 없다. hook 추가·등록 변경 시 등록 상태를 확인한다.

## Execution Environment

- Git hook은 수동 실행과 PATH·작업 디렉터리·shell이 다를 수 있다. 의존 도구를 못 찾으면 프로젝트에 선언한 환경부터 확인한다.
- `ai` 통합은 Git event와 별개인 beta 기능이다. 기존 설정에 있으면 공식 문서에서 설치 시 바뀌는 에이전트 설정과 다른 설정 관리 도구의 소유권 충돌을 확인한다.

## Official References

- [Install](https://lefthook.dev/usage/commands/install/), [check-install](https://lefthook.dev/usage/commands/check-install/)
- [2.3.2 synchronization](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/command/install.go) · [Hook replacement](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/command/lefthook.go)
- [Extends](https://lefthook.dev/configuration/extends/), [Remotes](https://lefthook.dev/configuration/remotes/), [Refetch frequency](https://lefthook.dev/configuration/refetch_frequency/)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Installing specific hooks](https://lefthook.dev/usage/commands/install/#installing-specific-hooks)
- [AI integration](https://lefthook.dev/configuration/ai/) · [Supported providers](https://lefthook.dev/configuration/ai/#supported-providers)
