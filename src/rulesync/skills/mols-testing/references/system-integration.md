# System Integration Testing

별도 시스템 간 실제 상호작용과 연동 contract 충족을 검증한다. 단순 프로세스 분리 여부만으로 이 level을 정하지 않는다.

## Design

- 참여 시스템, 연동 contract 정본, 지원 버전, 프로토콜·인증·schema·전달 의미를 파악한다.
- 정상 교환뿐 아니라 해당 contract에 중요한 timeout, 재시도, 중복 전달, 순서, 부분 실패, 버전 호환성, 복구를 검토한다.
- 소비자·제공자 contract 검사와 실제 연동 검증이 각각 증명하는 범위를 구분한다.
- 실제 연동 확인이 필요한 위험을 test double만으로 설계하지 않는다.

## Implementation

- 검증할 시스템 간 경계에 맞춰 실제 연동 환경이나 contract를 충실히 표현하는 환경을 사용한다.
- test double로 정상·실패 응답을 재현할 때는 실제 상호 운용성 검증과 구분한다.
- 요청·응답뿐 아니라 전달된 data, 지속 status, 중복 처리·실패 결과를 contract에 맞게 관찰한다.
- 위험에 맞춰 test 계정, 격리된 data, sandbox 등 안전한 환경을 사용하고 의도하지 않은 실제 거래나 공유 status 변경을 방지한다.
- 재시도와 비동기 처리는 의미 있는 완료·실패 조건으로 검증한다.

## Verification

- 실제 참여 시스템, 버전, 경계와 test double 적용 범위를 확인한다.
- test double의 contract가 지원하는 제공자 버전과 어긋날 위험은 현재 contract 정본이나 유효한 연동 증거와 대조한다.
- contract 불일치와 실패·복구 시나리오의 실질적 영향을 검증하는지 확인한다.
- 연동 환경이 없어 수행한 test double·contract 검사 결과를 실제 상호 운용성 증거로 확대하지 않는다.
- 실패 원인이 대상 시스템, 연동 contract, 연동 test 환경 중 어디에 있는지 구분한다.
