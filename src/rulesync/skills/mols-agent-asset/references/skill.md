# Skill Criteria

## Selection

- 호출자는 요청과 `description`만으로 인접 Skill 선택·제외를 구분할 수 있어야 함.
- 독립 호출이 필요하고 진입 전 구분 가능한 책임만 별도 Skill로 나눔. 진입 후 결정할 작업은 내부 분기로 두고 필요시 조합함.

## Structure

| Structure | When to Use | `SKILL.md` |
| --- | --- | --- |
| `Flat` | 분기 없는 원칙·문체 또는 단일 절차 | 원칙은 목록으로, 절차는 종료 조건과 함께 한 파일에 적음. |
| `Complex` · `Router` | 작업별로 다른 기준이나 플레이북 선택 | 공통 원칙·경계와 자료 선택 기준을 둠. |
| `Complex` · `Branching Playbook` | 진행 상태나 조회 결과에 따라 다음 행동 달라짐 | 판단 지점마다 자료 로드 조건, 행동, 종료 조건을 둠. |

## Progressive Disclosure

- 분기별로 필요한 자료와 건너뛸 자료를 구분함. 공통 선택 조건은 상위 섹션에 한 번만 적음.
- 이름과 상위 문맥만으로 선택하기 어려울 때만 링크나 조회 명령에 조건 또는 하위 주제를 덧붙임.
- 기준이 안정적이면 `references/` 파일이나 섹션을 연결함. 입력·환경별로 필요한 정보가 다르면 CLI나 필터 스크립트로 해당 부분만 조회함.
- 자료 확보 실패 가능성이 있고 실패 시 후속 행동이 달라질 때만 대안이나 보류 조건을 적음.

## Packaging

- Frontmatter와 패키지 구조는 [Agent Skills Specification](https://agentskills.io/specification)을 따름. 확장 필드는 대상 프로바이더 공식 스키마를 따름.
- `metadata.version`은 기본 생략함. 필요시 CalVer(`YYYY-MM-MICRO`)를 우선하고 SemVer가 더 적합하면 SemVer를 씀. 커밋마다 버전을 올리지 않음.
- 실행에 쓰는 파일만 포함함. 각 파일은 필요한 분기에서 상대 경로로 연결함.
- 반복 작업별로 대상 환경에서 독립 실행 가능한 스크립트 하나를 `scripts/`에 둠. 지침에 특정 실행 도구를 고정하지 않음.
- 다른 자산군 의존은 피함. 불가피하면 외부 참조와 필요 부분 직접 포함 중 더 단순한 쪽을 고름. 필수 선행 Skill과 런타임 전제는 `compatibility`에 적음.

## Anti-Patterns

- 본문에 숨은 호출 조건이나 `description`에 섞인 내부 분기·자료 로드 조건
- 하위 내용을 반복하거나 읽을 범위를 좁히지 않는 경유 문서
- 잘못된 행동을 유도하는 기본값·예시를 그대로 두고 덧붙인 경고
- 권한 격리 목적의 Skill 분할
