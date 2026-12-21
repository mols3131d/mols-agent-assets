# Lefthook Execution

프로젝트 도구 관리자가 선택한 Lefthook 버전과 실행 환경을 사용한다. 설치 버전의 `lefthook run --help`로 옵션을 확인한다.

## Native Commands

| Command | Purpose |
| --- | --- |
| `lefthook validate` | 설정의 유효성 확인 |
| `lefthook dump` | 병합된 실제 설정과 job 확인 |
| `lefthook run pre-commit` | 현재 staging을 기준으로 pre-commit 실행 |
| `lefthook run check` | 정의된 custom hook `check` 실행 |
| `lefthook run pre-commit --job lint` | 이름이 `lint`인 job만 실행 |
| `lefthook run pre-commit --tag checks` | `checks` tag로 job 선택 |
| `lefthook run pre-commit --file path/to/file` | 파일 template의 입력 파일을 지정 |
| `lefthook run pre-commit --all-files` | 파일 template에 Git 추적 파일 전체 공급 |

- 명령의 hook명·job명·tag는 실제 설정의 값으로 바꾼다.
- `--file`과 `--all-files`는 파일 template의 입력을 바꾼다. job의 내부 동작을 읽기 전용으로 바꾸거나 모든 명령을 파일 단위 검사로 제한하지 않는다.
- Git argument나 stdin이 필요한 hook은 수동 호출과 실제 Git event의 입력이 다를 수 있다. 해당 event의 계약을 확인한다.

실행 전 선택한 job의 수정·재스테이징 여부를 확인한다. 단순 검증만 요청되면 쓰기를 수반하는 job을 임의 실행하지 않는다.

## Failure Diagnosis

1. 실패 job, 실행한 명령, exit status와 skip 사유를 구분한다. 설정 오류는 `validate`, 병합·override가 의심되면 `dump`로 확인한다.
2. 파일 누락이나 skip이면 실제 입력 집합, `glob`·`exclude`, `root`, `skip`·`only` 조건을 확인한다.
3. 실행할 job에 Auto-fix나 `stage_fixed`가 있으면 `git status --short`, `git diff`, `git diff --cached`로 기존 변경과 staging 범위를 확인한다. 검사를 위해 파일을 임의로 stage하지 않는다. 부분 staging을 보존할 수 없는 실행은 중단한다.
4. 원인을 해결한 뒤 해당 job과 관련 파일만 재실행한다. 수정이 다른 job이나 의존 관계에 영향을 주거나 전체 검증이 필요하면 해당 범위로 실행을 확장한다.
5. Auto-fix를 실행했다면 working tree와 index의 diff를 다시 확인한다. 실패한 검사와 수정 파일, 재실행 범위, 미검증 범위를 구분한다.

`validate` 성공은 설정이 유효하다는 증거이며 job 실행 성공의 증거는 아니다. 파일 누락으로 모든 job이 skip된 실행도 검증 통과로 처리하지 않는다.

## Official References

- [run](https://lefthook.dev/usage/commands/run/), [validate](https://lefthook.dev/usage/commands/validate/), [dump](https://lefthook.dev/usage/commands/dump/)
- [Run specific jobs](https://lefthook.dev/usage/commands/run/#run-specific-jobs) · [Specify files](https://lefthook.dev/usage/commands/run/#specify-files)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Output](https://lefthook.dev/configuration/output/)
