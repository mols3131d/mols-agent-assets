---
name: mols-github-issues
description: >-
  Drafting, creating, or modifying GitHub Issues, including
  metadata and relationships. Excludes read-only retrieval,
  search, and summarization.
targets: ["*"]
---

## Principles

- 작업 전에 대상 저장소에서 이슈 작업에 적용되는 에이전트 정책을 찾아 따른다.
- 대상 저장소의 규칙과 템플릿을 우선한다.
- 기준이 부족하면 유사한 기존 이슈의 관행을 참고한다.
- 현재 작업의 판단에 필요한 정보만 조회한다.
- 메타데이터·관계·상태를 본문에 중복하지 않는다.

## Writing

- 새 이슈를 작성하기 전에 중복 여부를 확인한다.
- 제목은 대상과 문제 또는 기대하는 변화를 구체적으로 표현한다.
- 본문은 목적과 기대 결과를 이해하는 데 필요한 정보만 담는다.
- 사실, 추정, 제안을 구분한다.

## Metadata

- 저장소의 메타데이터 체계와 사용 관행을 따른다.
- GitHub 네이티브 메타데이터를 빠짐없이 검토하고, 근거가 있는 모든 항목을 채운다.
- 미결정 값을 임의로 추정하지 않는다.
- 초안에서는 메타데이터를 본문과 분리해 제시한다.

## Relationships

- 작업 분해는 Sub-issue로, 선행 조건은 Issue Dependency로 표현한다.
- 계층과 의존성을 독립적으로 판단한다.
- 단순 연관성은 이슈 참조로 표현한다.

## Boundaries

- 이슈와 초안에 봇 이름이나 팀 내 역할 등 내부 정보, 개인정보, 비밀값을 포함하지 않는다.
- 초안만 요청받으면 변경을 적용하지 않는다.
- 기존 이슈는 현재 상태를 확인하고 요청 범위만 변경한다.
- 변경 후 반영 결과를 확인하고 미반영 항목과 사유를 보고한다.
