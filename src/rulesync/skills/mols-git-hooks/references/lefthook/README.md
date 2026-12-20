# Lefthook

Reference version: `2.3`

요청한 작업과 현재 상태에 따라 필요한 자료만 읽는다. 여러 작업이 필요하면 해당 자료를 함께 사용한다.

## References

- [Configuration](configuration.md): hook·job 구성, 파일 선택, 필터, 실행 순서, Auto-fix 설정을 작성하거나 검토할 때 읽는다. 기존 hook 실행만 필요하면 skip한다.
- [Execution](execution.md): 기존 hook을 실행하거나 실패·skip 원인을 진단하고 재검증할 때 읽는다. 실행 없는 설정 설계·리뷰에서는 skip한다.
- [Installation](installation.md): hook 설치·동기화, worktree, 설정 병합 또는 실행 환경 문제를 진단할 때 읽는다. 설치·환경에 문제가 없는 job 실행과 순수 설정 설계에서는 skip한다.

자료에 없는 기능이나 버전별 동작은 설치 버전의 CLI 도움말과 [Lefthook 공식 문서](https://lefthook.dev/)에서 확인한다.
