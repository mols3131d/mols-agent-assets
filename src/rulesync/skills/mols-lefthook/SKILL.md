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

Git 훅 검증 범위나 Git 훅·task·CI 역할 분담 설계 시 `mols-dev-automation` 기준 적용한다. `mols-dev-automation` 사용 불가 시 저장소 기존 자동화 정책 따른다. Lefthook 설정·실행 시 이 스킬 참조 문서 따른다.

## Principles

- 프로젝트 지정 Lefthook 버전과 실행 환경 사용한다.
- 설정 여러 곳에 있으면 병합된 설정에서 대상 job 확인한다.
- 파일 선택, 필터, 실행 순서, 재스테이징에 Lefthook 옵션 우선 사용한다. 각 job에서 기존 프로젝트 명령 호출한다.
- 독립적인 job만 병렬 실행한다. 같은 파일 수정하거나 선행 job 결과 쓰는 job은 순차 실행한다.
- 설정 변경 후 구문 검증한다. 대표 포함·제외 사례별 실행 job과 각 job 처리 파일 확인한다.

## Anti-Patterns

- job 파일 필터 있어도 명령이 프로젝트 전체 수정할 수 있다. 명령에 전달할 파일 인자 확인한다.
- 설정 검증만 성공하거나 모든 job 건너뛰면 실행 성공으로 보고하지 않는다.
- 실패 피하려고 훅 끄거나 검사 대상 줄이지 않는다.

## Boundaries

- 조회·리뷰 시 설정, 훅 설치 상태, 작업 트리와 인덱스 변경하지 않는다.
- 자동 수정·재스테이징 전후에 작업 트리와 인덱스 diff를 각각 확인한다. 사용자가 선택한 변경 범위를 보존할 수 없으면 실행을 보류한다.

## References

작업별 필요 참조 문서만 읽는다.

- [Git Events](references/git-events.md) — Git 이벤트 선택, 실행 시점, 인자, 표준 입력, Git 상태, 실패 영향
- [Configuration](references/configuration.md) — job 구성, 파일 필터, 실행 순서, 자동 수정
- [Execution](references/execution.md) — 훅 실행, 실패·생략 원인 진단
- [Installation](references/installation.md) — 설치, 동기화, 설정 병합, worktree, 실행 환경 문제

## Official References

버전 차이 있으면 설치된 CLI 도움말과 해당 버전 릴리스 노트 대조한다. 자료 갱신 전 각 참조 문서 하단 공식 자료 확인한다. 검토한 버전은 `compatibility`에 기록한다.

- [Lefthook documentation](https://lefthook.dev/) · [Release notes](https://github.com/evilmartians/lefthook/releases)
- [Config file name](https://lefthook.dev/configuration/#config-file-name) · [Editor support](https://lefthook.dev/configuration/#editor-support) · [Schema](https://lefthook.dev/schema.json)
