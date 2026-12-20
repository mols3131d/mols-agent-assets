---
name: mols-git-hooks
description: >-
  Configuring, running, troubleshooting, optimizing, or reviewing Git hooks
  and hook managers, including Lefthook. Not for routine Git operations,
  CI-only design, or choosing what contracts to enforce.
compatibility: Git and the project hook manager are required for local hook execution.
targets: ["*"]
---

## Goal

Git hook으로 변경에 필요한 검증과 안전한 Auto-fix를 적시에 실행한다. 검증 범위와 실패 원인을 명확히 하며, 불필요한 실행 비용과 Git 상태 변경을 줄인다.

## Principles

- 기존 hook manager, 정본 설정, 프로젝트 실행 환경과 명령을 우선 사용한다.
- 파일 선택, 필터링, 실행 순서, 재실행, 재스테이징은 hook manager의 native 기능을 우선 사용한다.
- Git event의 실행 시점과 검증에 필요한 분석 범위를 구분한다. 파일 단위 검사만으로 정확할 때 변경된 파일로 범위를 제한한다.
- 서로 독립적인 job만 병렬 실행한다. 같은 파일을 수정하거나 선행 결과에 의존하는 job은 순차 실행한다.
- 실패한 job과 영향받는 범위부터 재검증한다. 좁은 재실행으로 전체 hook의 성공을 주장하지 않는다.
- 설정을 바꾼 경우 설정 검증과 대표 적용·제외 사례로 실제 동작을 확인한다. 실행하지 않은 검증과 skip된 job을 구분해 보고한다.

## Boundaries

- Local Git hook은 빠른 feedback을 제공하며 CI의 필수 merge gate를 대체하지 않는다.
- 검증 대상 contract, 개별 검사 도구의 규칙, CI admission 정책, 전체 개발환경 설계는 다루지 않는다.
- Git 조작, 에이전트 lifecycle hook 자체의 설계는 이 Skill의 책임이 아니다.
- 조회·리뷰 요청에서는 설정, hook 설치 상태, working tree와 index를 수정하지 않는다.
- Auto-fix와 재스테이징으로 변경되는 파일 범위를 실행 전에 확인하고 실행 후 diff를 검토한다. 사용자 변경과 의도한 staging 범위를 보존한다.
- 검증 실패를 해결하기 위해 hook을 비활성화하거나 검사 범위를 임의 축소하지 않는다. 필요한 검증을 수행할 수 없으면 미검증 사유를 보고한다.

## References

실제 사용 중인 hook manager와 요청한 작업에 해당하는 자료만 읽는다. 다른 manager를 사용하면 Lefthook 자료를 건너뛰고 해당 도구의 설치 버전과 공식 문서를 확인한다.

- [Lefthook Configuration](references/lefthook/configuration.md): hook·job 구성, 파일 선택, 필터, 실행 순서, Auto-fix 설정을 작성하거나 검토할 때 읽는다. 기존 hook 실행만 필요하면 skip한다.
- [Lefthook Execution](references/lefthook/execution.md): 기존 hook을 실행하거나 실패·skip 원인을 진단하고 재검증할 때 읽는다. 실행 없는 설정 설계·리뷰에서는 skip한다.
- [Lefthook Installation](references/lefthook/installation.md): hook 설치·동기화, worktree, 설정 병합 또는 실행 환경 문제를 진단할 때 읽는다. 설치·환경에 문제가 없는 job 실행과 순수 설정 설계에서는 skip한다.
