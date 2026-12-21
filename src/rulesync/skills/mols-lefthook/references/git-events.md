# Git Events

## Principles

- Git이 전달하는 위치 인자는 Lefthook의 `run`에서 `{1}`, `{2}`, `{3}`으로 참조한다. 파일 템플릿은 Lefthook이 별도로 계산한다.
- Git의 표준 입력을 읽는 job에는 `use_stdin: true`를 설정한다. 여러 job이 이 옵션을 사용하면 각 job이 입력 전체를 받는다. 사용자와 대화하는 `interactive`와 구분한다.
- 수동 실행 결과를 해석하기 전에 실제 Git 이벤트의 인자, 표준 입력, 인덱스 상태를 재현했는지 확인한다.

## Event Matrix

| Event | 실행 시점 | 주요 입력 | 실패 영향 |
| --- | --- | --- | --- |
| `pre-commit` | 커밋 메시지 준비 전 | 인덱스 | 커밋 중단 |
| `prepare-commit-msg` | 기본 메시지 생성 후, 편집 전 | 메시지 파일, 출처, 원본 커밋 | 커밋 중단 |
| `commit-msg` | 제안된 메시지 검사 시 | 메시지 파일 | 커밋 또는 병합 중단 |
| `post-commit` | 커밋 생성 후 | 새 HEAD | 커밋 유지 |
| `pre-push` | 원격 ref 갱신 전 | 원격 정보, ref별 표준 입력 | push 중단 |
| `post-checkout` | 작업 트리 갱신 후 | 이전·새 HEAD, 전환 유형 | 변경 유지, 종료 코드 전달 |
| `post-merge` | 병합 성공 후 | squash 여부 | 병합 결과 유지 |
| `pre-rebase` | rebase 시작 전 | upstream, 대상 브랜치 | rebase 중단 |
| `post-rewrite` | 커밋 재작성 후 | 작업 유형, 커밋별 표준 입력 | 재작성 결과 유지 |

## Commit

### pre-commit

Git은 위치 인자를 전달하지 않는다. `{staged_files}`는 경로 목록이다. 부분 스테이징한 파일에서 커밋할 내용만 검사하려면 인덱스의 내용을 읽는다.

### prepare-commit-msg

`{1}`은 메시지 파일 경로다. `{2}`는 출처에 따라 생략되거나 `message`, `template`, `merge`, `squash`, `commit` 중 하나다. `commit`이면 `{3}`에 원본 커밋 ID가 온다. 메시지를 초기화할 때 기존 입력을 보존한다.

### commit-msg

`{1}`이 가리키는 파일에서 제안된 메시지를 읽는다. `git commit --no-verify`는 `pre-commit`과 `commit-msg`를 생략하지만 `prepare-commit-msg`는 실행한다.

### post-commit

위치 인자 없이 호출된다. 생성된 커밋 정보는 `HEAD`에서 조회한다. 알림 등 커밋을 차단할 필요가 없는 작업에 사용한다.

## Push

### pre-push

`{1}`은 원격 이름, `{2}`는 원격 위치다. 이름 없이 위치를 지정하면 두 값이 같다. Git은 갱신할 ref마다 다음 형식의 한 줄을 표준 입력으로 전달한다.

```text
<local-ref> <local-oid> <remote-ref> <remote-oid>
```

- 새 ref는 원격 객체 ID가 모두 0이다.
- 삭제할 ref는 로컬 ref가 `(delete)`이고 로컬 객체 ID가 모두 0이다.
- 파일 검사에는 `{push_files}`를 사용한다. ref별 정책은 표준 입력의 모든 줄에 적용한다. `git push --no-verify`는 이 훅을 생략한다.

## Working Tree

### post-checkout

`{1}`과 `{2}`는 이전 HEAD와 새 HEAD다. `{3}`은 브랜치 전환이면 `1`, 파일 복원이면 `0`이다. 최초 checkout에서는 이전 HEAD가 모두 0일 수 있다. 훅이 실패해도 이미 갱신된 작업 트리는 유지된다.

### post-merge

`{1}`은 squash 병합이면 `1`, 그 외에는 `0`이다. 충돌로 병합이 실패하면 실행되지 않는다. squash 병합에서는 새 병합 커밋이 생겼다고 가정하지 않는다.

## History Rewrite

### pre-rebase

`{1}`은 upstream이다. `{2}`는 대상 브랜치를 명시했을 때만 전달된다. 현재 브랜치를 rebase할 때는 생략된다.

### post-rewrite

`{1}`은 `amend` 또는 `rebase`다. 표준 입력에서 줄마다 이전 객체 ID, 새 객체 ID, 선택적 추가 정보를 읽는다. squash나 fixup에서는 여러 이전 ID가 하나의 새 ID에 대응할 수 있다.

## Anti-Patterns

- 작업 트리에서 읽은 파일 전체를 다시 스테이징하면 사용자가 제외한 변경까지 커밋될 수 있다.
- 현재 브랜치만 검사하면 여러 ref를 한 번에 push할 때 다른 ref의 변경을 놓친다.
- 모든 이력 변경을 `post-rewrite`로 추적하면 이 훅을 호출하지 않는 도구의 변경을 놓친다.

## Official References

- [pre-commit](https://git-scm.com/docs/githooks#_pre_commit) · [prepare-commit-msg](https://git-scm.com/docs/githooks#_prepare_commit_msg) · [commit-msg](https://git-scm.com/docs/githooks#_commit_msg) · [post-commit](https://git-scm.com/docs/githooks#_post_commit)
- [pre-push](https://git-scm.com/docs/githooks#_pre_push) · [post-checkout](https://git-scm.com/docs/githooks#_post_checkout) · [post-merge](https://git-scm.com/docs/githooks#_post_merge)
- [pre-rebase](https://git-scm.com/docs/githooks#_pre_rebase) · [post-rewrite](https://git-scm.com/docs/githooks#_post_rewrite)
- [Git arguments](https://lefthook.dev/configuration/run/#git-arguments) · [File templates](https://lefthook.dev/configuration/run/) · [use_stdin](https://lefthook.dev/configuration/use_stdin/) · [interactive](https://lefthook.dev/configuration/interactive/)
