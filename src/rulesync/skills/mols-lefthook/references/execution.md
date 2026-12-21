# Lefthook Execution

프로젝트 도구 관리자가 선택한 Lefthook 버전·실행 환경 사용한다. 설치 버전의 `lefthook run --help`로 옵션 확인한다.

## Native Commands

| Command | Purpose |
| --- | --- |
| `lefthook validate` | 설정 유효성 확인 |
| `lefthook dump` | 병합된 실제 설정·job 확인 |
| `lefthook run pre-commit` | 현재 staging 기준 pre-commit 실행 |
| `lefthook run check` | 정의된 custom hook `check` 실행 |
| `lefthook run pre-commit --job lint` | `lint` job만 실행 |
| `lefthook run pre-commit --tag checks` | `checks` tag로 job 선택 |
| `lefthook run pre-commit --file path/to/file` | 파일 template 입력 파일 지정 |
| `lefthook run pre-commit --all-files` | 파일 template에 Git 추적 파일 전체 공급 |

- 명령의 hook명·job명·tag는 실제 설정값으로 바꾼다.
- `--file`과 `--all-files`는 파일 template 입력만 바꾼다. job을 읽기 전용으로 바꾸거나 모든 명령을 파일 단위 검사로 제한하지 않는다.
- Git argument나 stdin 필요한 hook은 수동 호출과 실제 Git event 입력이 다를 수 있다. 해당 event 계약 확인한다.

실행 전 선택한 job의 수정·재스테이징 여부 확인한다. 검증만 요청되면 쓰기 작업 있는 job 임의 실행하지 않는다.

## Failure Diagnosis

1. 실패 job, 실행 명령, exit status, skip 사유 구분한다. 설정 오류는 `validate`, 병합·override 의심 시 `dump`로 확인한다. `remotes` 있으면 결과 해석 전 [원격 설정의 적용 여부](installation.md#configuration-resolution) 확인한다.
2. 파일 누락·skip 시 실제 입력 집합, `glob`·`exclude`, `root`, `skip`·`only` 조건 확인한다.
3. 실행할 job에 Auto-fix나 `stage_fixed` 있으면 `git status --short`, `git diff`, `git diff --cached`로 기존 변경·staging 범위 확인한다. 검사 위해 파일 임의로 stage하지 않는다. 부분 staging 보존 불가 시 실행 중단한다.
4. 원인 해결 후 해당 job과 관련 파일만 재실행한다. 수정이 다른 job·의존 관계에 영향 주거나 전체 검증 필요하면 해당 범위로 실행 확장한다.
5. Auto-fix 실행 후 working tree·index diff 재확인한다. 실패한 검사, 수정 파일, 재실행 범위, 미검증 범위 구분한다.

`validate` 성공은 설정 유효성만 증명한다. job 실행 성공은 보장하지 않는다. 파일 필터로 선택한 job이 제외되면 `no job matching` 오류 날 수 있다. 실행된 job과 처리한 파일 확인 후에만 검증 통과로 판단한다.

## Official References

- [run](https://lefthook.dev/usage/commands/run/), [validate](https://lefthook.dev/usage/commands/validate/), [dump](https://lefthook.dev/usage/commands/dump/)
- [Run specific jobs](https://lefthook.dev/usage/commands/run/#run-specific-jobs) · [Specify files](https://lefthook.dev/usage/commands/run/#specify-files)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Output](https://lefthook.dev/configuration/output/)
