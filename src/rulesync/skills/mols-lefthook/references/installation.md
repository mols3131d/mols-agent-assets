# Lefthook Installation

## Configuration Resolution

- 지원 설정 경로 중 프로젝트 정본을 찾는다. 여러 설정 파일을 병렬 생성하지 않는다.
- `extends`, `remotes`, `lefthook-local.*` 있으면 병합 결과를 `lefthook dump`로 확인한다. remote 출처·ref와 적용할 명령 확인 후 실행한다.
- `dump`와 `validate`는 로컬 cache의 remote 설정만 읽는다. cache 부재·노후로 원격 설정 적용 여부가 불명확하면 job 미정의로 단정하지 않는다. 조회·리뷰 중 승인 없이 fetch하지 않는다.

## Hook Registration

1. `git rev-parse --show-toplevel`, `git rev-parse --git-path hooks`, `git config --show-origin --get core.hooksPath`로 저장소와 hook 경로를 확인한다. Worktree는 `.git/hooks`가 작업 디렉터리에 직접 있다고 가정하지 않는다.
2. `lefthook check-install`로 설치·동기화 상태를 검사한다. 현재 버전 미지원 시 버전별 공식 문서와 실제 hook 경로를 확인한다.
3. 기존 설치 정책상 필요할 때만 `lefthook install`을 실행한다. Lefthook 부재 또는 hook 설치 필요 시 프로젝트 기존 setup 경로를 먼저 사용한다. 설치는 검증과 달리 hook 파일을 수정하고 설정 없으면 설정 파일을 생성한다.
4. `core.hooksPath` 또는 다른 hook manager와 충돌 시 기존 소유자와 영향을 확인한다. 승인 없이 `--force`, `--reset-hooks-path`를 사용하거나 공유 hook을 덮어쓰지 않는다.
5. 설치 후 `lefthook check-install`과 필요한 실제 실행 결과로 확인한다. 설치 확인만으로 job 성공을 판단하지 않는다.

등록된 hook은 실행 시 설정을 다시 읽으므로 명령 수정만으로 매번 재설치할 필요 없다. 새 hook 추가 또는 등록 상태 변경 시 등록 상태를 확인한다.

## Execution Environment

- Git hook의 PATH, 작업 디렉터리, shell은 수동 실행 환경과 다를 수 있다. 의존 도구를 못 찾으면 프로젝트에 선언된 실행 환경을 먼저 확인한다.
- `ai` 통합은 Git event와 별개인 beta 기능이다. 기존 설정에 있으면 공식 문서에서 설치 시 수정되는 에이전트 설정과 다른 설정 관리 도구의 소유권 충돌을 확인한다.

## Official References

- [Install](https://lefthook.dev/usage/commands/install/), [check-install](https://lefthook.dev/usage/commands/check-install/)
- [Extends](https://lefthook.dev/configuration/extends/), [Remotes](https://lefthook.dev/configuration/remotes/), [Refetch frequency](https://lefthook.dev/configuration/refetch_frequency/)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Installing specific hooks](https://lefthook.dev/usage/commands/install/#installing-specific-hooks)
- [AI integration](https://lefthook.dev/configuration/ai/) · [Supported providers](https://lefthook.dev/configuration/ai/#supported-providers)
