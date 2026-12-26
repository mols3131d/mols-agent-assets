# Lefthook Configuration

## Hooks and Jobs

- Git event에 맞는 hook 사용한다. Git event와 독립 실행할 검증 묶음은 custom hook으로 정의 가능.
- `jobs`로 실행 단위 정의하고 선별 재실행할 job에 고유 `name` 부여한다. 기존 `commands`·`scripts` 이유 없이 변환하지 않는다.
- `run`에서 기존 프로젝트 명령 호출한다. native 설정으로 정확한 scope 표현 불가할 때만 별도 로직 추가한다.
- 기본은 순차 실행. 독립 job은 `parallel: true`, 실패 시 후속 job 중단할 순차 흐름은 `piped: true` 사용한다. 같은 실행 그룹에 둘 다 지정 불가.
- 실행 흐름이나 공통 필터가 필요할 때만 그룹화한다. 그룹의 `root`, `glob`, `exclude`, `env`, `files`는 하위 job에도 적용된다.
- Lefthook 2.3.2는 상위 그룹과 하위 job의 `tags`와 `file_types`를 누적한다. 상위 그룹의 태그만 일치해도 하위 job이 `--tag` 조건을 통과한다. 누적된 `file_types`로 하위 job의 입력 파일을 필터링한다.

## File Scope

| Mechanism | Effect |
| --- | --- |
| `{staged_files}` | 커밋할 staged 파일 선택 |
| `{push_files}` | 현재 `HEAD` 기준 변경 파일 선택. [실제 push의 ref 범위](git-events.md#pre-push)와 다를 수 있음 |
| `{all_files}` | Git 추적 파일 전체 선택 |
| `files` + `{files}` | 기본 파일 집합으로 표현 불가한 파일 선택 |
| `glob`, `exclude` | 파일 집합 포함·제외 필터 |
| `root` | 실행 디렉터리 변경 및 pre-commit·pre-push 또는 custom `files` 경로 필터링 |
| `skip`, `only` | Git 상태, ref, 실행 조건별 job·hook 제어 |

- 파일 template 사용 시 Lefthook이 경로 escaping과 명령 길이 제한에 따른 분할 실행 처리. 직접 shell 문자열로 파일 목록 조립하지 않는다.
- `skip`과 `only` 충돌 시 `skip` 우선.
- `glob`은 Git 저장소 root 기준으로 평가. `root` 설정해도 기준 동일.
- 기본 matcher `gobwas`의 `**`는 한 단계 이상 디렉터리에 매칭. root 파일과 중첩 파일 함께 포함하려면 별도 pattern 쓰거나 `glob_matcher: doublestar` 선택한다. matcher 변경 시 기존 `glob`과 `exclude`에도 영향.
- 파일 템플릿 없이 필터만 지정하면 설치 버전에서 일치·불일치 사례 각각 확인한다. 필터는 명령의 파일 인자 대체 불가.

## Auto-fix

- `pre-commit`에서 `stage_fixed: true`인 job이 성공하면 Lefthook이 `git add` 대상을 모은다. `git add`가 실패하면 훅도 실패한다. `--no-stage-fixed`는 재스테이징을 끄지만 명령의 파일 수정은 막지 않는다.
- Lefthook 2.3.2는 `run`의 파일 템플릿에 실제로 넣은 경로를 우선 사용한다. 필터를 거쳐 치환한 경로가 없을 때만 staged 파일 목록에 필터를 적용한다.
- `{all_files}`, `--all-files`, `--file`로 대상이 넓어지면 명령이 수정하지 않은 파일의 기존 변경도 스테이징될 수 있다. 실행 전에 추가할 경로와 사용자가 선택한 범위를 대조한다.
- formatter와 fixer가 승인된 파일만 수정하고 재스테이징 시 의도하지 않은 변경 포함되지 않는지 확인한다. 파일 전체 검사·수정 명령에 변경 파일 필터만 붙여 안전하다고 가정하지 않는다.
- `fail_on_changes`는 추적 파일 수정 시 실패 정책. 읽기 전용 검증과 Auto-fix 필요한 실행 구분해 사용한다.

## Official References

- [Jobs](https://lefthook.dev/configuration/jobs/), [file_types](https://lefthook.dev/configuration/file_types/), [parallel](https://lefthook.dev/configuration/parallel/), [piped](https://lefthook.dev/configuration/piped/)
- [2.3.2 group scope](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/scope.go) · [Job selection and restaging](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/job.go)
- [File templates](https://lefthook.dev/configuration/run/), [files](https://lefthook.dev/configuration/files/), [glob](https://lefthook.dev/configuration/glob/), [glob matcher](https://lefthook.dev/configuration/glob_matcher/), [root](https://lefthook.dev/configuration/root/), [exclude](https://lefthook.dev/configuration/exclude/)
- [skip](https://lefthook.dev/configuration/skip/), [only](https://lefthook.dev/configuration/only/), [stage_fixed](https://lefthook.dev/configuration/stage_fixed/), [fail_on_changes](https://lefthook.dev/configuration/fail_on_changes/)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Quotes](https://lefthook.dev/configuration/run/#quotes) · [Scripts](https://lefthook.dev/configuration/run/#scripts)
