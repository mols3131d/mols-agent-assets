---
name: mols-github-issues
description: >-
  Drafting, creating, or updating GitHub issues, including their metadata
  and relationships. Excludes requests to only read, search, or summarize issues.
targets: ["*"]
---

## Principles

- 작업 전에 대상 저장소에서 이슈 관련 에이전트 정책을 찾아 따른다.
- 대상 저장소의 규칙과 템플릿을 우선한다.
- 기준이 부족하면 유사한 이슈의 관행을 참고한다.
- 현재 작업에 필요한 정보만 조회한다.
- 본문에 메타데이터·관계·상태를 중복해 적지 않는다.

## Writing

- 새 이슈를 작성하기 전에 중복 여부를 확인한다.
- 핵심을 빠르게 이해하도록 제목과 본문을 간결하고 명확하게 쓴다.
- 제목에 대상과 함께 문제나 기대하는 변화를 구체적으로 쓴다.
- 본문에는 목적과 기대 결과를 이해하는 데 필요한 정보만 담는다.
- 사실, 추정, 제안을 구분한다.

## Metadata

- 저장소의 메타데이터 체계와 사용 관행을 따른다.
- GitHub 네이티브 메타데이터 항목을 모두 검토한다.
- 근거가 있는 항목은 모두 채운다.
- 정해지지 않은 값은 추정하지 않는다.
- 초안에서는 메타데이터를 본문과 분리해 제시한다.

## Relationships

- 하위 작업은 Sub-issue로 연결한다.
- 선행 조건은 Issue Dependency로 표시한다.
- 계층과 의존성은 독립적으로 판단한다.
- 단순한 연관성은 이슈 참조로 표시한다.

## Boundaries

- 이슈와 초안에 봇 이름이나 팀 내 역할 등 내부 정보, 개인정보, 비밀값을 넣지 않는다.
- 초안만 요청받으면 GitHub에 변경을 적용하지 않는다.
- 기존 이슈를 변경하기 전에 현재 상태를 확인한다.
- 요청 범위 안에서만 변경한다.
- 변경 후 요청한 내용이 반영됐는지 확인한다.
- 미반영 항목과 사유를 보고한다.
