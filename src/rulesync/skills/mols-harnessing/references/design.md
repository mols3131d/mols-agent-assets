# Harnessing Design

## Design Criteria

- Source of truth: 보호할 contract와 정상·위반 판정 기준은 기존 정본 참조 또는 파생. 실행 환경별 갱신 필요한 정책 복제 피한다.
- Mechanism composition: mechanism별 보장 속성과 사각지대 구분해 필요한 효과에 맞춰 조합한다. 동일 scope·시점·실패 유형 중복 보호 피하고 독립적 보호 효과 보존한다.
- Coverage: 관계 기반 제약은 변경 file 밖 의존 관계까지 분석 scope에 포함한다. 새 영역·정책 변경 검사 누락 막도록 범위 규칙 정의한다.
- Enforcement placement: 조기 수정 가능한 피드백 지점과 실제 차단 지점 구분해 entry point별 실행·결과 전달·차단 여부 정한다. 실행 중 보호 필요한 contract는 부수 효과 전에 강제한다. 검사 실패·미실행·판정 불가는 contract 충족으로 취급하지 않는다.
- Exceptions and ratchet: exception의 대상·근거·승인 범위를 정의한다. 기존 위반을 허용할 때는 단순 총량 대신 신규 위반과 기존 위반의 악화를 구분하는 기준을 선택한다. 일반 수정이 exception 확대나 기준 재설정으로 이어지지 않게 한다.
- Feedback and workflow: 기존 작업 entry point에서 올바른 경로 찾고 실행 가능하게 설계한다. 검출 진단에 위반 contract, 관련 위치·관계, 수정 방향 연결한다.
- Generation and updates: 생성·갱신 도구는 정본 파생 영역과 사람 편집 영역 구분한다. 재생성·중단 후 재개 시 보존·갱신·제거 범위 정한다. 덮어쓰기 권한 불분명한 부분 보존하고 충돌 알린다.
- Validation criteria: 선택한 mechanism과 강제 mode에 맞춰 정상·위반·허용 exception·관련 사각지대 검증 사례를 정한다. 실패 사례가 의도한 제약 때문에 실패하는지, 실제 적용 경로의 결과 전달과 차단 효과가 작동하는지 검증 대상에 포함한다.

## Output and Boundaries

- 보호할 contract, 선택한 mechanism과 주요 대안, 적용·분석 scope, 강제 mode와 실행 entry point, 필요한 exception·피드백, 검증 기준 제시한다.
- 기존 수단 재사용이나 별도 harness 생략 판단도 허용한다.
- 구현 요청 없으면 설계 제안에서 멈추고 harness 구현으로 확대하지 않는다.
