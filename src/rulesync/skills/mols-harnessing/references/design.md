# Harnessing Design

## Design Criteria

- Source of truth: 보호할 contract와 정상·위반 판정 기준을 기존 정본에서 참조하거나 파생한다. 실행 환경마다 따로 갱신해야 하는 정책 복제는 피한다.
- Mechanism composition: 각 mechanism이 보장하는 속성과 남는 사각지대를 구분해 필요한 효과에 맞춰 조합한다. 동일한 scope·시점·실패 유형을 중복 보호하지 않되, 독립적인 보호 효과는 보존한다.
- Coverage: 관계 기반 제약은 변경된 file 밖의 의존 관계까지 분석 scope에 포함한다. 새 영역이나 정책 변경이 검사에서 누락되지 않도록 범위 규칙을 정의한다.
- Enforcement placement: 조기에 수정 가능한 피드백 지점과 실제 차단 지점을 구분해 entry point별 실행·결과 전달·차단 여부를 정한다. 실행 중 보호가 필요한 contract는 부수 효과 이전에 강제한다. 검사 실패·미실행·판정 불가를 contract 충족으로 취급하지 않는다.
- Exceptions and ratchet: exception의 대상·근거·승인 범위를 정의한다. 기존 위반을 허용할 때는 단순 총량 대신 신규 위반과 기존 위반의 악화를 구분하는 기준을 선택한다. 일반 수정이 exception 확대나 기준 재설정으로 이어지지 않게 한다.
- Feedback and workflow: 기존 작업 entry point에서 올바른 경로를 발견하고 실행할 수 있게 설계한다. 검출 진단에는 위반 contract, 관련 위치·관계, 수정 방향을 연결한다.
- Generation and updates: 생성·갱신 도구는 정본 파생 영역과 사람 편집 영역을 구분한다. 재생성 및 중단 후 재개 시 보존·갱신·제거 범위를 정한다. 덮어쓸 권한이 불분명한 부분은 보존하고 충돌을 알린다.
- Validation criteria: 선택한 mechanism과 강제 mode에 맞춰 정상·위반·허용 exception·관련 사각지대 검증 사례를 정한다. 실패 사례가 의도한 제약 때문에 실패하는지, 실제 적용 경로의 결과 전달과 차단 효과가 작동하는지 검증 대상에 포함한다.

## Output and Boundaries

- 보호할 contract, 선택한 mechanism과 주요 대안, 적용·분석 scope, 강제 mode와 실행 entry point, 필요한 exception·피드백, 검증 기준을 제시한다.
- 기존 수단의 재사용이나 별도 harness를 두지 않는 판단도 허용한다.
- 구현이 함께 요청되지 않았다면 설계 제안에서 멈추고 harness 구현으로 확대하지 않는다.
