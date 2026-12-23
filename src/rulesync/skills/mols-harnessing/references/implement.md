# Harnessing Implementation

## Steps

1. 보호할 contract, 합의된 적용·분석 scope와 강제 mode, 기존 harness, 실행 entry point 확인한다. 세부 기술은 기존 contract 보존 범위에서 선택한다.
2. 언어·tool 기본 기능과 기존 검증 로직 우선 재사용한다. 기본 기능 부족할 때만 custom 구현 추가한다. 같은 제약 정본을 local·CI 등 실행 경로에 중복하지 않는다.
3. 의도한 entry point에 연결한다. 변경 file만 검사해 관계 위반 놓칠 경우 관련 의존성과 소비자 분석한다. 새 영역에도 기존 범위 규칙 적용되는지 확인한다.
4. 위반 검출·차단 도구는 위반 contract, 관련 위치, 수정 방향을 진단으로 제공한다. 올바른 경로 안내하는 지원 도구는 결과 재현 가능하고 기존 작업 흐름에서 바로 발견·실행 가능하게 구성한다.
5. 의도한 강제 mode에 맞는 대표 사례를 실제 entry point에서 검증한다. 미수행 검증은 구분해 보고한다.

## Boundaries

- harness 구현 명목으로 무관한 리팩토링이나 새 설계 contract 도입하지 않는다.
