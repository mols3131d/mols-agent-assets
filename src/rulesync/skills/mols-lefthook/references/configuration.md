# Lefthook Configuration

## Hooks and Jobs

- Git event에 맞는 hook을 쓴다. Git event와 별개로 실행할 검증은 custom hook으로 묶을 수 있다.
- `jobs`로 실행 단위를 정한다. 선별 재실행할 job엔 고유 `name`을 준다. 기존 `commands`·`scripts`는 이유 없이 변환하지 않는다.
- `run`은 기존 프로젝트 명령을 호출한다. native 설정으로 정확한 범위를 표현할 수 없을 때만 로직을 추가한다.
- 기본은 순차 실행이다. 독립 job엔 `parallel: true`, 실패 시 후속 job을 멈출 순차 흐름엔 `piped: true`를 쓴다. 한 그룹에 둘 다 쓸 수 없다.
- 실행 흐름이나 공통 필터가 필요할 때만 묶는다. 그룹의 `root`, `glob`, `exclude`, `env`, `files`는 하위 job에도 적용된다.
- Lefthook 2.3.2는 그룹과 하위 job의 `tags`와 `file_types`를 누적한다. 그룹 태그만 맞아도 하위 job은 `--tag`를 통과한다. 누적한 `file_types`로 하위 job의 파일을 거른다.

## File Scope

| Mechanism | Effect |
| --- | --- |
| `{staged_files}` | 커밋할 staged 파일 |
| `{push_files}` | 현재 `HEAD` 기준 변경 파일. [실제 push의 ref 범위](git-events.md#pre-push)와 다를 수 있음 |
| `{all_files}` | Git 추적 파일 전체 |
| `files` + `{files}` | 기본 집합으로 표현할 수 없는 파일 |
| `glob`, `exclude` | 파일 포함·제외 필터 |
| `root` | 실행 디렉터리 변경, pre-commit·pre-push 또는 custom `files` 경로 필터링 |
| `skip`, `only` | Git 상태·ref·실행 조건별 job·hook 제어 |

- 파일 템플릿을 쓰면 Lefthook이 경로 escaping과 명령 길이 제한에 따른 분할 실행을 처리한다. shell 문자열로 파일 목록을 조립하지 않는다.
- `skip`과 `only`가 충돌하면 `skip`이 우선한다.
- `glob`은 Git 저장소 root 기준이다. `root`를 설정해도 같다.
- 기본 matcher `gobwas`의 `**`는 디렉터리 한 단계 이상과 매칭된다. root 파일도 포함하려면 별도 패턴이나 `glob_matcher: doublestar`를 쓴다. matcher 변경은 기존 `glob`과 `exclude`에도 영향을 준다.
- 필터는 파일 인자를 대신하지 않는다. 템플릿 없이 필터만 쓰면 설치 버전에서 일치·불일치 사례를 확인한다.

## Auto-fix

- `pre-commit`에서 `stage_fixed: true`인 job이 성공하면 Lefthook이 `git add` 대상을 모은다. `git add`가 실패하면 훅도 실패한다. `--no-stage-fixed`는 재스테이징을 끄지만 명령의 파일 수정은 막지 않는다.
- Lefthook 2.3.2는 `run`의 파일 템플릿에 넣은 경로를 우선 쓴다. 필터를 거쳐 치환한 경로가 없을 때만 staged 목록에 필터를 적용한다.
- `{all_files}`, `--all-files`, `--file`로 범위가 넓어지면 명령이 수정하지 않은 파일의 기존 변경도 스테이징될 수 있다. 실행 전 추가할 경로와 사용자 선택을 대조한다.
- 전체 검사·수정 명령에 변경 파일 필터만 붙여 안전하다고 보지 않는다. formatter와 fixer가 승인된 파일만 수정하는지, 재스테이징에 의도한 변경만 포함되는지 확인한다.
- `fail_on_changes`는 추적 파일 수정 시 실패 정책이다. 읽기 전용 검증과 Auto-fix 실행을 구분해 쓴다.

## Official References

- [Jobs](https://lefthook.dev/configuration/jobs/), [file_types](https://lefthook.dev/configuration/file_types/), [parallel](https://lefthook.dev/configuration/parallel/), [piped](https://lefthook.dev/configuration/piped/)
- [2.3.2 group scope](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/scope.go) · [Job selection and restaging](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/job.go)
- [File templates](https://lefthook.dev/configuration/run/), [files](https://lefthook.dev/configuration/files/), [glob](https://lefthook.dev/configuration/glob/), [glob matcher](https://lefthook.dev/configuration/glob_matcher/), [root](https://lefthook.dev/configuration/root/), [exclude](https://lefthook.dev/configuration/exclude/)
- [skip](https://lefthook.dev/configuration/skip/), [only](https://lefthook.dev/configuration/only/), [stage_fixed](https://lefthook.dev/configuration/stage_fixed/), [fail_on_changes](https://lefthook.dev/configuration/fail_on_changes/)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Quotes](https://lefthook.dev/configuration/run/#quotes) · [Scripts](https://lefthook.dev/configuration/run/#scripts)
