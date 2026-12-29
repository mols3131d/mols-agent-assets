# Skill Criteria

## Selection

- 호출자는 요청과 `description`만으로 인접 Skill을 선택·제외할 수 있어야 한다.
- 독립 호출이 필요하고 진입 전에 구분할 수 있는 책임만 별도 Skill로 나눈다. 진입 후 결정할 일은 내부 분기로 두고 필요하면 조합한다.

## Structure

| Structure | When to Use | `SKILL.md` |
| --- | --- | --- |
| `Flat` | 분기 없는 원칙·문체 또는 단일 절차 | 한 파일에 원칙 목록 또는 종료 조건을 포함한 절차 |
| `Complex` · `Router` | 작업별 기준이나 플레이북 선택 | 공통 원칙·경계와 자료 선택 기준 |
| `Complex` · `Branching Playbook` | 진행 상태·조회 결과에 따라 다음 행동 결정 | 판단 지점별 자료 로드 조건·행동·종료 조건 |

## User Guide

- Skill 루트의 `README.md`는 기본적으로 생략한다.
- `description`만으로 사용자가 요청을 구성하거나 결과를 해석하기 어려울 때만 `README.md`를 허용한다. 해당 어려움을 해소하는 입력 조건, 요청 예시, 결과 해석이나 주의사항만 담는다.
- 에이전트가 실행에 필요한 지침은 `SKILL.md`와 실행 자료에 둔다.
- `SKILL.md`를 비롯한 모든 실행 자료에서 해당 Skill의 루트 `README.md`를 언급하거나 링크하지 않는다. 실행 중 자동으로 읽는 대상에서도 제외한다.

## Progressive Disclosure

- 분기별로 읽을 자료와 생략할 자료를 나눈다. 공통 선택 조건은 상위 섹션에 한 번만 쓴다.
- 이름과 상위 문맥만으로 고르기 어려울 때만 링크·조회 명령에 조건이나 하위 주제를 덧붙인다.
- 안정된 기준은 `references/` 파일이나 섹션으로 연결한다. 입력·환경별로 필요한 정보가 다르면 CLI나 필터 스크립트로 그 부분만 조회한다.
- 자료 확보에 실패할 수 있고 실패 시 행동이 달라질 때만 대안이나 보류 조건을 쓴다.

## Packaging

- Frontmatter와 패키지 구조는 [Agent Skills Specification](https://agentskills.io/specification)을, 확장 필드는 대상 프로바이더의 공식 스키마를 따른다.
- `metadata.version`은 기본적으로 생략한다. 버전이 필요하면 CalVer(`YYYY-MM-MICRO`)를 우선하되 SemVer가 더 적합하면 이를 쓴다. 커밋마다 올리지 않는다.
- 실행에 쓰는 파일만 담는다. [User Guide](#user-guide) 조건을 충족한 안내서만 예외로 허용한다. 실행 자료는 필요한 분기에서 상대 경로로 연결한다.
- 반복 작업별로 대상 환경에서 독립 실행할 스크립트 하나를 `scripts/`에 둔다. 지침에 실행 도구를 고정하지 않는다.
- 다른 자산군에 대한 의존은 피한다. 불가피하면 외부 참조와 필요한 부분만 넣는 방식 중 더 단순한 쪽을 택한다. 필수 선행 Skill·런타임 전제는 `compatibility`에 적는다.

## Anti-Patterns

- 본문에 숨은 호출 조건이나 `description`에 섞인 내부 분기·자료 로드 조건
- 하위 내용을 반복하거나 읽을 범위를 좁히지 않는 경유 문서
- 오동작을 유도하는 기본값·예시는 두고 경고만 추가
- 권한 격리 목적의 Skill 분할
