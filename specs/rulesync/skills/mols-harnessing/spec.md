# Mols Harnessing Spec

[PRD](prd.md)의 요구사항을 만족하기 위한 패밀리의 구조와 책임 경계를 정의한다.

## Architecture

`mols-harnessing`은 공통 판단 기준과 메커니즘 선택의 정본이다. 라이프사이클 활동별 멤버는 해당 활동에 특화된 방법론만 소유한다.

| Member | Responsibility | Mutation |
| --- | --- | --- |
| `mols-harnessing` | 공통 판단 및 하네싱 수단 비교 | 별도 작업 권한 부여 없음 |
| `mols-harnessing-discover` | 하네싱 후보와 근거 발견 | 하네스 변경 없음 |
| `mols-harnessing-design` | 메커니즘·범위·강도와 검증 기준 설계 | 하네스 변경 없음 |
| `mols-harnessing-implement` | 작동하는 하네스 구현 | 허용된 범위 |
| `mols-harnessing-review` | 필요성·정확성·실효성·비용 평가 | 하네스 변경 없음 |
| `mols-harnessing-maintain` | 현재 계약과의 정합성 복구 | 허용된 범위 |
| `mols-harnessing-optimize` | 보호 효과를 보존하며 순효용 개선 | 허용된 범위 |

활동은 독립적으로 선택한다. 라이프사이클은 필수 호출 순서가 아니며 검증은 구현·유지보수·최적화에도 포함된다. 발견사항의 수용과 실제 작업 범위 결정은 호출자가 담당한다.

각 멤버는 개별 배포 패키지이며 공통 스킬 의존성이 충족되는 환경을 전제로 한다. 패키지 외부 상대 경로와 다른 전문 스킬 패밀리에 대한 필수 의존성은 두지 않는다.

## Responsibility Boundaries

| Owner | Responsibility |
| --- | --- |
| Harnessing family | 기계적 하네싱의 전문 판단과 생명주기 활동 |
| Agent asset authoring | 자연어 자산과 기계적 하네싱 간 배치 판단, 자산 작성 |
| Testing | 일반 테스트 설계·구현·검증 방법론 |
| Code review | 일반 코드 리뷰 방법론 |
| Subagent / caller | 역할·권한·위임 및 실제 변경 승인 |
| Target project | 의도된 아키텍처·기술 계약·예외·검증 진입점 |

`review`는 하네스 자체의 보호 효과와 순효용을 판단하며 일반 코드 리뷰를 대체하지 않는다. `maintain`은 정합성 복구, `optimize`는 정합성을 보존한 개선에 집중한다.

## Evolution

- 공통 기준은 상위 스킬에 두고, 개별 활동의 판단과 실행 절차만 멤버에 둔다.
- 메커니즘과 하네싱 대상은 보조 분류다. 활동과의 조합마다 멤버를 만들지 않는다.
- 독립적으로 선택·로드할 가치가 있을 때만 상세 레퍼런스나 새 멤버를 추가한다.
- 범용 자산에는 특정 프로젝트의 계약이나 커스텀 하네스 구현을 내장하지 않는다.
