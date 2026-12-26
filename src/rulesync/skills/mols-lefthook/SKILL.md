---
name: mols-lefthook
description: >-
  Configure, run, or review Lefthook jobs, or install Git hooks with Lefthook.
  Use for lefthook.yml and to diagnose file selection, staging, skipped jobs,
  or slow hooks. Exclude general Git hook strategy and other hook managers.
compatibility: >-
  Local execution requires Git and Lefthook. This skill references Lefthook 2.3.2.
  Optionally uses mols-dev-automation for repository automation design.
metadata:
  version: "2026.12.1"
targets: ["*"]
---

# Mols Lefthook

## Repository Automation

Git 훅의 검증 범위나 훅·task·CI 역할은 `mols-dev-automation`에 따라 설계한다. `mols-dev-automation`을 쓸 수 없으면 저장소 자동화 정책을 따른다. Lefthook 설정·실행은 이 스킬의 자료를 따른다.

## Principles

- 프로젝트가 정한 Lefthook 버전과 환경을 쓴다. 설정이 여럿이면 병합 결과에서 job을 확인한다.
- 파일 선택·필터·실행 순서·재스테이징엔 Lefthook 옵션을 우선 쓴다. job마다 기존 프로젝트 명령을 호출한다.
- 독립 job만 병렬로 실행한다. 같은 파일을 수정하거나 선행 결과를 쓰면 순차 실행한다.
- 설정 변경 후 구문을 검증한다. 대표 포함·제외 사례별로 실행한 job과 job별 처리 파일을 확인한다.

## Anti-Patterns

- job 필터가 있어도 명령은 프로젝트 전체를 수정할 수 있다. 파일 인자를 확인한다.
- 설정 검증만 성공하거나 모든 job을 생략하면 실행 성공으로 보고하지 않는다.
- 실패를 피하려고 훅을 끄거나 검사 대상을 줄이지 않는다.

## Boundaries

- 조회·리뷰 시 설정·훅 설치 상태·작업 트리·인덱스를 바꾸지 않는다.
- 사용자 선택 범위를 보존할 수 없으면 실행을 보류한다. 자동 수정·재스테이징 전후로 작업 트리와 인덱스 diff를 각각 확인한다.

## References

필요한 자료만 읽는다.

- [Git Events](references/git-events.md) — 이벤트 선택, 시점, 인자, 표준 입력, Git 상태, 실패 영향
- [Configuration](references/configuration.md) — job 구성, 파일 필터, 실행 순서, 자동 수정
- [Execution](references/execution.md) — 훅 실행, 실패·생략 진단
- [Installation](references/installation.md) — 설치, 동기화, 설정 병합, worktree, 실행 환경 문제

## Official References

버전이 다르면 설치된 CLI 도움말과 해당 릴리스 노트를 대조한다. 갱신 전 각 문서 하단의 공식 자료를 확인한다. 검토 버전은 `compatibility`에 적는다.

- [Lefthook documentation](https://lefthook.dev/) · [Release notes](https://github.com/evilmartians/lefthook/releases)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Editor support](https://lefthook.dev/configuration/#editor-support) · [Schema](https://lefthook.dev/schema.json)
