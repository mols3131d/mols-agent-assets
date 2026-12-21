---
name: mols-lefthook
description: >-
  Configuring, installing, running, troubleshooting, optimizing, or reviewing
  Lefthook jobs and Git hook registration. Use for lefthook.yml, file filters,
  staging, and skipped jobs. Exclude general Git hook strategy and other hook managers.
compatibility: >-
  Local execution requires Git and Lefthook. This skill references Lefthook 2.3.
targets: ["*"]
---

# Mols Lefthook

## Principles

- 프로젝트가 지정한 Lefthook 버전과 실행 환경을 사용한다. 설정이 여러 곳에 있으면 병합 결과에서 대상 job을 확인한다.
- 파일 선택, 필터링, 실행 순서, 재스테이징은 Lefthook 옵션으로 먼저 표현한다. 각 job은 기존 프로젝트 명령을 호출한다.
- 독립적인 job만 병렬로 실행한다. 같은 파일을 수정하거나 선행 결과에 의존하는 job은 순서대로 실행한다.
- 설정 변경 후 구문을 검증하고 대표적인 포함·제외 사례에서 어떤 job이 어떤 파일을 처리하는지 확인한다.

## Anti-Patterns

- 필터를 통과한 job이 전체 프로젝트를 수정할 수 있다. 호출한 명령이 받는 파일 인자까지 확인한다.
- 설정 검증 성공이나 모든 job의 생략을 실행 성공으로 보고하지 않는다. 실패를 피하려고 훅을 끄거나 대상을 줄이지 않는다.

## Boundaries

- 조회·리뷰에서는 설정, 훅 설치 상태, 작업 트리와 인덱스를 변경하지 않는다.
- 자동 수정 전후에 작업 트리와 인덱스의 차이를 각각 확인한다. 사용자가 선택한 변경을 보존할 수 없으면 재스테이징을 중단한다.

## References

작업에 해당하는 자료만 읽는다. 여러 작업이 필요하면 해당 자료를 함께 사용한다.

- [Git Events](references/git-events.md) — Git 이벤트를 선택하거나 실행 시점, 인자, 표준 입력, Git 상태, 실패 영향을 판단할 때 읽는다.
- [Configuration](references/configuration.md) — job 구성, 필터, 실행 순서, 자동 수정을 설계하거나 검토할 때 읽는다.
- [Execution](references/execution.md) — 훅을 실행하거나 실패·생략 원인을 진단할 때 읽는다.
- [Installation](references/installation.md) — 설치, 동기화, 설정 병합, worktree, 실행 환경 문제를 다룰 때 읽는다.

## Official References

버전 차이가 있으면 설치된 CLI의 도움말과 해당 릴리스를 대조한다. 자료를 갱신할 때는 각 문서 하단의 관련 섹션을 확인하고 검토한 버전을 `compatibility`에 기록한다.

- [Lefthook documentation](https://lefthook.dev/) · [Release notes](https://github.com/evilmartians/lefthook/releases)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Editor support](https://lefthook.dev/configuration/#editor-support) · [Schema](https://lefthook.dev/schema.json)
