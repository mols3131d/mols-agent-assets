# Lefthook Configuration

## Hooks and Jobs

- Git event에 맞는 hook을 사용한다. Git event와 독립적으로 실행할 검증 묶음은 custom hook으로 정의할 수 있다.
- `jobs`로 실행 단위를 정의하고 선별 재실행할 job에 고유한 `name`을 부여한다. 기존 `commands`·`scripts`를 이유 없이 변환하지 않는다.
- `run`에서 기존 프로젝트 명령을 호출한다. 정확한 scope를 native 설정으로 표현할 수 없을 때만 별도 로직을 추가한다.
- 기본 실행은 순차 실행이다. 독립 job은 `parallel: true`, 실패 시 후속 job을 중단할 순차 흐름은 `piped: true`를 사용한다. 같은 실행 그룹에 둘을 함께 지정할 수 없다.
- 그룹화는 실행 흐름이나 공통 필터가 필요할 때만 사용한다. 그룹의 `root`, `glob`, `exclude`, `env`, `files`만 하위 job에 적용된다. 다른 옵션은 각 job에 설정한다.

## File Scope

| Mechanism | Effect |
| --- | --- |
| `{staged_files}` | 커밋할 staged 파일 선택 |
| `{push_files}` | push할 변경 파일 선택 |
| `{all_files}` | Git이 추적하는 파일 전체 선택 |
| `files` + `{files}` | 기본 파일 집합으로 표현할 수 없는 파일 선택 |
| `glob`, `exclude` | 파일 집합의 포함·제외 필터 |
| `root` | 실행 디렉터리 변경과 pre-commit·pre-push 또는 custom `files`의 경로 필터링 |
| `skip`, `only` | Git 상태, ref, 실행 조건에 따른 job·hook 제어 |

- 파일 template을 사용하면 Lefthook이 경로 escaping과 명령 길이 제한에 따른 분할 실행을 처리한다. 직접 shell 문자열로 파일 목록을 조립하지 않는다.
- `skip`과 `only` 조건이 충돌하면 `skip`이 우선한다.
- `glob`은 Git 저장소 root를 기준으로 평가하며 `root`를 설정해도 기준이 바뀌지 않는다.
- 기본 matcher인 `gobwas`의 `**`는 한 단계 이상의 디렉터리에 매칭한다. root 파일과 중첩 파일을 함께 포함하려면 별도 pattern을 쓰거나 `glob_matcher: doublestar`를 선택한다. matcher 변경은 기존 `glob`과 `exclude`에도 영향을 준다.
- 파일 템플릿 없이 필터만 지정하면 설치 버전에서 일치·불일치 사례를 각각 확인한다. 필터가 명령의 파일 인자를 대신하지 않는다.

## Auto-fix

- `stage_fixed: true`는 `pre-commit`에서만 작동하며 job이 실행된 뒤 대상 파일을 다시 stage한다. `files` 지정 여부와 필터에 따라 재스테이징 대상이 달라진다.
- formatter와 fixer가 승인된 파일만 수정하고, 재스테이징으로 의도하지 않은 변경이 포함되지 않는지 확인한다. 파일 전체를 검사·수정하는 명령에 변경 파일 필터만 붙여 안전하다고 가정하지 않는다.
- `fail_on_changes`는 추적 파일 수정에 대한 실패 정책이다. 읽기 전용 검증과 Auto-fix가 필요한 실행을 구분해 사용한다.

## Official References

- [Jobs](https://lefthook.dev/configuration/jobs/), [parallel](https://lefthook.dev/configuration/parallel/), [piped](https://lefthook.dev/configuration/piped/)
- [File templates](https://lefthook.dev/configuration/run/), [files](https://lefthook.dev/configuration/files/), [glob](https://lefthook.dev/configuration/glob/), [glob matcher](https://lefthook.dev/configuration/glob_matcher/), [root](https://lefthook.dev/configuration/root/), [exclude](https://lefthook.dev/configuration/exclude/)
- [skip](https://lefthook.dev/configuration/skip/), [only](https://lefthook.dev/configuration/only/), [stage_fixed](https://lefthook.dev/configuration/stage_fixed/), [fail_on_changes](https://lefthook.dev/configuration/fail_on_changes/)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [Quotes](https://lefthook.dev/configuration/run/#quotes) · [Scripts](https://lefthook.dev/configuration/run/#scripts)
