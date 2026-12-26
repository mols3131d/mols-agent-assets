# Git Events

## Principles

- Git 위치 인자는 Lefthook `run`의 `{1}`, `{2}`, `{3}`으로 참조한다. 파일 템플릿은 Lefthook이 따로 계산한다.
- Git 표준 입력을 읽는 job마다 `use_stdin: true`를 설정한다. 각각 입력 전체를 받는다. 사용자 대화용 `interactive`와 구분한다.
- 수동 실행 결과 해석 전 실제 Git 이벤트의 인자·표준 입력·인덱스 상태를 재현했는지 확인한다.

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

위치 인자는 없다. `{staged_files}`는 경로 목록이다. 부분 스테이징 시 커밋할 내용만 검사하려면 인덱스를 읽는다.

### prepare-commit-msg

`{1}`은 메시지 파일 경로다. 출처에 따라 `{2}`는 생략되거나 `message`, `template`, `merge`, `squash`, `commit` 중 하나다. `commit`이면 `{3}`은 원본 커밋 ID다. 메시지 초기화 시 기존 입력을 보존한다.

### commit-msg

`{1}`의 파일에서 제안 메시지를 읽는다. `git commit --no-verify`는 `pre-commit`과 `commit-msg`를 생략하고 `prepare-commit-msg`는 실행한다.

### post-commit

위치 인자는 없다. 새 커밋 정보는 `HEAD`에서 조회한다. 알림 등 커밋을 차단할 필요가 없는 작업에 쓴다.

## Push

### pre-push

`{1}`은 원격 이름, `{2}`는 원격 위치다. 위치만 지정하면 두 값이 같다. Git은 갱신할 ref마다 표준 입력으로 한 줄씩 보낸다.

```text
<local-ref> <local-oid> <remote-ref> <remote-oid>
```

- 새 ref의 원격 객체 ID는 모두 0이다.
- 삭제 시 로컬 ref는 `(delete)`, 로컬 객체 ID는 모두 0이다.
- `{push_files}`는 현재 `HEAD` 기준이다. Git이 보낸 ref 목록은 읽지 않는다.
- Lefthook 2.3.2의 `run` job은 템플릿·필터 없이도 현재 브랜치의 변경 파일을 확인할 수 있다.
- 파일 지정과 `--force` 없이 `HEAD`와 `@{push}`를 비교해 변경 파일이 없으면 `use_stdin: true`여도 표준 입력 전달 전에 명령을 생략할 수 있다.
- 다른 브랜치나 여러 ref를 push하면 Git이 표준 입력으로 보낸 모든 ref, 생략 사유, 실제 처리한 ref를 대조한다.
- `git push --no-verify`는 이 훅을 생략한다.

## Working Tree

### post-checkout

`{1}`은 이전 HEAD, `{2}`는 새 HEAD다. `{3}`은 브랜치 전환 시 `1`, 파일 복원 시 `0`이다.

checkout을 수행하는 `git clone`과 `git worktree add`에서도 실행된다. 이때 이전 HEAD는 모두 0, `{3}`은 `1`이다. 훅 실패 시에도 작업 트리 변경은 유지된다.

### post-merge

`{1}`은 squash 병합 시 `1`, 그 외에는 `0`이다. 충돌로 병합에 실패하면 실행되지 않는다. squash 시 새 병합 커밋을 가정하지 않는다.

## History Rewrite

### pre-rebase

일반 rebase에서 `{1}`은 upstream이다. Git 2.53.0의 `git rebase --root`는 대신 `--root`를 넘긴다. 대상 브랜치나 커밋을 명시해야 `{2}`를 넘긴다.

Lefthook 2.3.2의 기본 훅은 `--root`를 그대로 넘겨 CLI가 job 시작 전에 알 수 없는 옵션으로 거부할 수 있다. Git 인자와 CLI 오류부터 확인한다. job이 시작됐을 때만 `{1}`의 revision 처리를 점검한다.

### post-rewrite

`{1}`은 `amend` 또는 `rebase`다. 표준 입력 줄마다 이전 객체 ID, 새 객체 ID, 선택적 추가 정보를 읽는다. squash·fixup 시 여러 이전 ID가 새 ID 하나에 대응할 수 있다.

## Anti-Patterns

- 파일 전체를 재스테이징하면 사용자가 뺀 변경까지 커밋될 수 있다.
- 여러 ref를 push할 때 현재 브랜치만 검사하면 다른 ref의 변경을 놓친다.
- `post-rewrite`만 추적하면 이 훅을 호출하지 않는 도구의 변경을 놓친다.

## Official References

- [pre-commit](https://git-scm.com/docs/githooks#_pre_commit) · [prepare-commit-msg](https://git-scm.com/docs/githooks#_prepare_commit_msg) · [commit-msg](https://git-scm.com/docs/githooks#_commit_msg) · [post-commit](https://git-scm.com/docs/githooks#_post_commit)
- [pre-push](https://git-scm.com/docs/githooks#_pre_push) · [post-checkout](https://git-scm.com/docs/githooks#_post_checkout) · [post-merge](https://git-scm.com/docs/githooks#_post_merge)
- [pre-rebase](https://git-scm.com/docs/githooks#_pre_rebase) · [post-rewrite](https://git-scm.com/docs/githooks#_post_rewrite)
- [Git 2.53.0 rebase](https://github.com/git/git/blob/v2.53.0/builtin/rebase.c) · [Lefthook 2.3.2 hook](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/templates/hook.tmpl) · [Command selection](https://github.com/evilmartians/lefthook/blob/v2.3.2/internal/run/controller/command/build_command.go)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [File templates](https://lefthook.dev/configuration/run/) · [use_stdin](https://lefthook.dev/configuration/use_stdin/) · [interactive](https://lefthook.dev/configuration/interactive/)
