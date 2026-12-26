# Lefthook Execution

프로젝트 도구 관리자가 선택한 Lefthook 버전·실행 환경 사용한다. 설치 버전의 `lefthook run --help`로 옵션 확인한다.

## Before Running

- Lefthook 2.3.2의 `run`은 기본적으로 훅을 찾기 전에 동기화를 시도한다. 설치 기록이 없거나 설정과 다르면 훅 파일을 설치할 수 있으므로 [기존 훅과 교체 승인 범위](installation.md#hook-registration)를 먼저 확인한다.
- 병합된 훅의 공통 `setup`은 job 선택 전에 실행될 수 있다. `--no-auto-install`은 자동 동기화만 끄므로 `setup`과 선택한 job의 쓰기 여부를 별도로 확인한다.
- `pre-commit`은 job의 `stage_fixed` 설정과 무관하게 부분 스테이징한 파일의 나머지 변경을 job 시작 전에 숨기고 실행 후 복원을 시도한다. `--no-stage-fixed`를 쓰면 이 절차를 생략한다.
- `pre-commit`이나 자동 수정 전에는 `git status --short`, `git diff`, `git diff --cached`로 기존 변경과 [재스테이징 대상](configuration.md#auto-fix)을 대조한다. 검사를 위해 파일을 임의로 stage하지 않는다. 부분 스테이징을 보존할 수 없으면 실행하지 않는다.
- 조회·리뷰·검증만 요청받고 임시 변경을 포함한 쓰기 가능성을 배제할 수 없으면 `run`을 보류한다. 설정과 기존 로그로 확인한 범위만 보고한다.

## Native Commands

| Command | Purpose |
| --- | --- |
| `lefthook validate` | 설정 유효성 확인 |
| `lefthook dump` | 병합된 실제 설정·job 확인 |
| `lefthook run pre-commit` | 현재 staging 기준 pre-commit 실행 |
| `lefthook run check` | 정의된 custom hook `check` 실행 |
| `lefthook run pre-commit --job lint` | `lint` job 선택 |
| `lefthook run pre-commit --tag checks` | `checks` tag로 job 선택 |
| `lefthook run pre-commit --file path/to/file` | 파일 template 입력 파일 지정 |
| `lefthook run pre-commit --all-files` | 파일 template에 Git 추적 파일 전체 공급 |

- 명령의 hook명·job명·tag는 실제 설정값으로 바꾼다.
- `--file`과 `--all-files`는 파일 템플릿 입력과 `stage_fixed`의 추가 대상을 바꿀 수 있다. job을 읽기 전용으로 바꾸거나 모든 명령을 파일 단위 검사로 제한하지 않는다.
- Git 인자나 표준 입력이 필요한 훅은 수동 호출과 [실제 Git 이벤트의 입력](git-events.md)이 다를 수 있다.

## Failure Diagnosis

1. 실행한 job과 명령, 종료 코드, 생략 사유를 확인한다. [CLI 인자 오류](git-events.md#pre-rebase) 등 job 시작 전 중단과 생략, 명령 실패를 구분한다.
2. 설정 오류는 `validate`, 병합·override 의심 시 `dump`로 확인한다. `remotes` 있으면 결과 해석 전 [원격 설정의 적용 여부](installation.md#configuration-resolution) 확인한다.
3. 파일 누락·생략 시 실제 입력, [상위 그룹과 하위 job](configuration.md#hooks-and-jobs)의 `tags`·`file_types`, `glob`·`exclude`, `root`, `skip`·`only`를 확인한다. [pre-push](git-events.md#pre-push)는 표준 입력을 전달하기 전의 생략 여부도 확인한다.
4. 재실행이 허용되면 원인 해결 후 해당 job과 관련 파일만 재실행한다. 수정이 다른 job·의존 관계에 영향 주거나 전체 검증 필요하면 해당 범위로 실행 확장한다.
5. 자동 수정·재스테이징 후 작업 트리와 인덱스 diff를 재확인한다. 실패한 검사, 수정 파일, 재실행 범위, 미검증 범위 구분한다.

`validate` 성공은 설정 유효성만 증명한다. job 실행 성공은 보장하지 않는다. 파일 필터로 선택한 job이 제외되면 `no job matching` 오류 날 수 있다. 실행된 job과 처리한 파일 확인 후에만 검증 통과로 판단한다.

## Official References

- [run](https://lefthook.dev/usage/commands/run/), [validate](https://lefthook.dev/usage/commands/validate/), [dump](https://lefthook.dev/usage/commands/dump/)
- [no_auto_install](https://lefthook.dev/configuration/no_auto_install/) · [setup](https://lefthook.dev/configuration/setup/)
- [2.3.2 execution order](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/controller.go) · [Partial staging](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/guard.go)
- [Run specific jobs](https://lefthook.dev/usage/commands/run/#run-specific-jobs) · [Specify files](https://lefthook.dev/usage/commands/run/#specify-files)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Output](https://lefthook.dev/configuration/output/)
