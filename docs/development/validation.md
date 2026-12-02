---
description: 문서와 Rulesync 관리 자산의 구조 검증 범위와 근거를 확인할 때 사용하는 정책입니다.
---

# Validation

Validation은 문서 frontmatter, 설정·스키마와 작성 원본에서 파생되는 projection의 정합성을 확인합니다. 파일 표현은 [Formatting](formatting.md), 실행 동작은 [Testing](testing.md), 통합 경계는 [Continuous Integration](ci.md)이 소유합니다.

## Execution

- 문서 frontmatter는 [Frontmatter Rulesync 규칙](../../.rulesync/rules/frontmatter.md)의 기준을 따릅니다. 현재 저장소 전용 자동 검사기는 제공하지 않으므로 변경 범위를 검토합니다.
- Rulesync 관리 자산은 `mise run rulesync-doctor`와 `mise run rulesync-preview`로 공식 CLI의 strict doctor와 configured projection dry-run을 실행합니다. CLI의 성공을 모든 warning의 부재, 모든 target의 호환성이나 실제 runtime 동작의 증거로 확대하지 않습니다.
- `docs/`에 자동 생성 인덱스를 유지하지 않습니다. 기존 카탈로그 파일은 별도 관리 범위이며, 카탈로그 인덱스 자동 갱신·drift 검사는 제공하지 않습니다.

생성 결과를 작성 원본으로 수정하지 않습니다. 실제 검증 범위는 실행한 명령·관찰한 결과를 근거로 판단합니다. 검증하지 않은 항목을 통과했다고 표시하지 않습니다.
