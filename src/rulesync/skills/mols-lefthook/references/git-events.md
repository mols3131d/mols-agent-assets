# Git Events

## Principles

- Git 위치 인자는 Lefthook `run`에서 `{1}`, `{2}`, `{3}`으로 참조하라. 파일 템플릿은 Lefthook이 별도 계산함.
- Git 표준 입력 읽는 job에 `use_stdin: true` 설정하라. 여러 job이 사용하면 각각 입력 전체 받음. 사용자와 대화하는 `interactive`와 구분하라.
- 수동 실행 결과 해석 전 실제 Git 이벤트 인자, 표준 입력, 인덱스 상태 재현 여부 확인하라.

## Event Matrix

| Event | 실행 시점 | 주요 입력 | 실패 영향 |
| --- | --- | --- | --- |
| `pre-commit` | 커밋 메시지 준비 전 | 인덱스 | 커밋 중단 |
| `prepare-commit-msg` | 기본 메시지 생성 후, 편집 전 | 메시지 파일, 출처, 원본 커밋 | 커밋 중단 |
| `commit-msg` | 제안 메시지 검사 시 | 메시지 파일 | 커밋 또는 병합 중단 |
| `post-commit` | 커밋 생성 후 | 새 HEAD | 커밋 유지 |
| `pre-push` | 원격 ref 갱신 전 | 원격 정보, ref별 표준 입력 | push 중단 |
| `post-checkout` | 작업 트리 갱신 후 | 이전·새 HEAD, 전환 유형 | 변경 유지, 종료 코드 전달 |
| `post-merge` | 병합 성공 후 | squash 여부 | 병합 결과 유지 |
| `pre-rebase` | rebase 시작 전 | upstream 또는 `--root`, 명시한 대상 | rebase 중단 |
| `post-rewrite` | 커밋 재작성 후 | 작업 유형, 커밋별 표준 입력 | 재작성 결과 유지 |

## Commit

### pre-commit

Git 위치 인자 없음. `{staged_files}`는 경로 목록. 부분 스테이징 파일에서 커밋할 내용만 검사하려면 인덱스 내용 읽어라.

### prepare-commit-msg

`{1}`은 메시지 파일 경로. `{2}`는 출처 따라 생략되거나 `message`, `template`, `merge`, `squash`, `commit` 중 하나. `commit`이면 `{3}`에 원본 커밋 ID 전달됨. 메시지 초기화 시 기존 입력 보존하라.

### commit-msg

`{1}`이 가리키는 파일에서 제안 메시지 읽어라. `git commit --no-verify`는 `pre-commit`과 `commit-msg` 생략, `prepare-commit-msg` 실행.

### post-commit

위치 인자 없이 호출됨. 생성된 커밋 정보는 `HEAD`에서 조회하라. 알림 등 커밋 차단 불필요한 작업에 사용하라.

## Push

### pre-push

`{1}`은 원격 이름, `{2}`는 원격 위치. 이름 없이 위치 지정하면 두 값 같음. Git은 갱신할 ref마다 다음 형식 한 줄을 표준 입력으로 전달함.

```text
<local-ref> <local-oid> <remote-ref> <remote-oid>
```

- 새 ref는 원격 객체 ID 모두 0.
- 삭제할 ref는 로컬 ref `(delete)`, 로컬 객체 ID 모두 0.
- `{push_files}`는 현재 `HEAD` 기준으로 계산하며 Git이 전달한 ref 목록을 읽지 않음.
- Lefthook 2.3.2의 `run` job은 파일 템플릿·필터가 없어도 현재 브랜치의 변경 파일을 확인할 수 있음. 파일 지정과 `--force` 없이 `HEAD`와 `@{push}`를 비교해 빈 목록을 얻으면 `use_stdin: true`여도 표준 입력을 전달하기 전에 명령을 생략할 수 있음.
- 다른 브랜치나 여러 ref를 push할 때는 Git이 표준 입력으로 보낸 모든 ref와 생략 사유, 명령이 실제로 처리한 ref를 대조하라.
- `git push --no-verify`는 이 훅 생략함.

## Working Tree

### post-checkout

`{1}`은 이전 HEAD, `{2}`는 새 HEAD. `{3}`은 브랜치 전환 시 `1`, 파일 복원 시 `0`. checkout 수행하는 `git clone`과 `git worktree add`에서도 실행됨. 이때 이전 HEAD는 모두 0, `{3}`은 `1`. 훅 실패해도 갱신된 작업 트리 유지됨.

### post-merge

`{1}`은 squash 병합 시 `1`, 그 외 `0`. 충돌로 병합 실패 시 실행 안 됨. squash 병합 시 새 병합 커밋 생겼다고 가정하지 마라.

## History Rewrite

### pre-rebase

일반 rebase의 첫 인자 `{1}`은 upstream. Git 2.53.0의 `git rebase --root`는 upstream 대신 `--root`를 전달함. 두 번째 인자 `{2}`는 대상 브랜치나 커밋을 명시할 때만 전달됨.

Lefthook 2.3.2의 기본 훅은 `--root`를 그대로 넘겨 CLI가 job 시작 전에 알 수 없는 옵션으로 거부할 수 있음. Git이 전달한 인자와 CLI 오류를 먼저 확인하라. job이 시작된 경우에만 `{1}`의 revision 처리를 점검하라.

### post-rewrite

`{1}`은 `amend` 또는 `rebase`. 표준 입력 줄마다 이전 객체 ID, 새 객체 ID, 선택적 추가 정보 읽어라. squash나 fixup 시 여러 이전 ID가 새 ID 하나에 대응 가능.

## Anti-Patterns

- 작업 트리 파일 전체 다시 스테이징하면 사용자가 제외한 변경까지 커밋될 수 있음.
- 현재 브랜치만 검사하면 여러 ref 동시 push 시 다른 ref 변경 놓침.
- 모든 이력 변경을 `post-rewrite`로 추적하면 이 훅 호출하지 않는 도구의 변경 놓침.

## Official References

- [pre-commit](https://git-scm.com/docs/githooks#_pre_commit) · [prepare-commit-msg](https://git-scm.com/docs/githooks#_prepare_commit_msg) · [commit-msg](https://git-scm.com/docs/githooks#_commit_msg) · [post-commit](https://git-scm.com/docs/githooks#_post_commit)
- [pre-push](https://git-scm.com/docs/githooks#_pre_push) · [post-checkout](https://git-scm.com/docs/githooks#_post_checkout) · [post-merge](https://git-scm.com/docs/githooks#_post_merge)
- [pre-rebase](https://git-scm.com/docs/githooks#_pre_rebase) · [post-rewrite](https://git-scm.com/docs/githooks#_post_rewrite)
- [Git 2.53.0 rebase](https://github.com/git/git/blob/v2.53.0/builtin/rebase.c) · [Lefthook 2.3.2 hook](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/templates/hook.tmpl) · [Command selection](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/command/build_command.go)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [File templates](https://lefthook.dev/configuration/run/) · [use_stdin](https://lefthook.dev/configuration/use_stdin/) · [interactive](https://lefthook.dev/configuration/interactive/)
