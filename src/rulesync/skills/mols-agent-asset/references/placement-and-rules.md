# Placement, Harnessing, and Rules

요구사항을 기계적 harness로 둘지 자연어 자산으로 둘지 정하고, 자산 유형 선택과 Rule 작성·정리에 적용한다.

## Mechanical Harnessing

자연어 지침을 쓰기 전에 repo·session 공통의 기계적 harness로 강제할 수 있는지 먼저 확인한다.

- 정적·회귀 check: 구문, format, link, type, schema, 회귀 rule은 linter, formatter, typechecker, test, CI에 맡긴다.
- 공통 실행 경계: project나 session 전체의 file 쓰기 차단, command 제한, tool 전후 자동 check는 runtime 권한, sandbox, hook으로 강제한다.
- 작업별 격리: main session 권한은 유지한 채 특정 위임 작업만 좁은 권한·tool·context로 격리해야 하면 Subagent로 판단한다.
- 반복 기계 작업: 기존 tool이 다루지 못하는 반복 check·parsing·변환은 단일 실행 script로 분리한다. runner 중립성과 억지 기계화 금지 기준은 [Cost Efficiency](cost-efficiency.md)를 따른다.
- 자연어 잔류 영역: 맥락 해석, 설계 trade-off, 예외 판단처럼 기계가 판별할 수 없는 기준만 자연어로 남긴다. harness가 없는 환경에 자연어 안전망을 두더라도 기계적 보장과 혼동하지 않는다.

## Asset Ownership

공통 harness로 해결되지 않는 요구는 다음 순서로 소유를 정한다.

1. 기존 소유자 우선: 이미 책임을 가진 문서, Rule, Skill, Subagent가 있으면 새 자산을 만들지 않고 기존 소유자에 둔다.
2. Rule: repo 전체나 특정 path·확장자에서 작업 의도와 무관하게 항상 지켜야 하는 불변식과 안전 경계에 쓴다. `description` 기반 Rule은 vendor 지원 편차가 크므로 path·확장자 rule로 충분하면 구조 rule을 쓰고, 필요하면 `SKILL.md`로 주입한다.
3. Subagent: 특정 위임 작업에 context·model·추론·권한 격리, 병렬 실행, 역할별 runtime harness가 필요하고 이점이 cost 증가와 provider 종속을 정당화할 때 선택한다.
4. Skill: 현재 대화 맥락을 공유해야 하거나 격리가 불필요하고, 작업 의도 판단으로 동적 로드할 절차, 판단 기준, playbook, tool·script 조합일 때 선택한다. path 선택자로 억지 구현하지 않는다.

기존 자산의 경계가 흐려지면 재배치한다. 상시 Rule에 특정 작업 절차가 쌓이면 Skill로 내리고, Skill에 항상 참인 불변식이 반복되면 Rule이나 기계적 harness로 올린다.

## Rule Layering

Rule은 자동 주입되는 상시 context이므로 진입 장벽을 높게 유지한다.

- 전역 Rule에는 repo 전체에 항상 참인 소수의 불변식만 둔다. 하위 영역 rule은 해당 directory·path·확장자 범위로 내린다.
- 일회성 지시, 장황한 tutorial, 쉽게 낡는 file 목록과 line 번호를 넣지 않는다.
- 생성되거나 투영된 사본을 직접 고치지 않고 항상 정본만 수정한다. 전체 복제보다 상속·투영과 최소 차이를 우선한다.
- 특정 vendor의 선택자·상속·우선순위 동작을 다른 runtime의 보편 rule처럼 가정하지 않는다.

## Safe Rule Deduplication

겹치는 Rule을 옮기거나 합치기 전에 네 가지를 확인한다.

1. 적용 범위: 현재 적용 대상과 의도된 적용 대상이 같은가?
2. 요구 성격: 같은 rule인가, 특정 범위의 예외나 더 좁은 재정의인가?
3. 정본 여부: 둘 다 편집 정본인가, 하나가 상속·투영된 파생 사본인가?
4. 배치 위치: 적용 범위와 우선순위를 왜곡하지 않고 합칠 자리가 있는가?

단순 반복만으로 중복이라 단정하지 않는다. 의도된 예외를 보존하고, 근거가 모호하면 추측으로 합치지 않고 보류한다.
