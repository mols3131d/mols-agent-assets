# Harnessing Maintenance

## Steps

1. 원래 보호하려던 contract, 현재 권위 있는 contract 정본, harness 설정·실행 결과·변경 이력을 대조한다. 현재 code 구현이 바뀌었다는 사실만으로 새 contract를 추론하지 않는다.
2. 원인을 실제 제품 위반, 승인된 contract 변경, 검사기 구현 결함, 적용 scope 누락, tool·환경 문제로 구분한다. 실제 제품 위반을 검사기 오류로 간주하지 않는다.
3. contract와 exception 정본을 기준으로 필요한 harness와 실행 entry point 연결만 갱신한다. 구조 이동, 새 영역 추가, tool 버전 변화로 적용 scope와 관계 분석 범위가 달라졌는지 확인한다.
4. 기존 exception과 `Ratchet` 기준을 검토해 승인된 contract 변경만 반영한다. 검사 실패를 없애기 위해 exception을 확대하거나 기존 위반 기준을 재설정하지 않는다.
5. 의도한 효과에 해당하는 기존 사례와 변경된 contract·실행 경로를 재검증한다.
6. contract 변경 근거와 harness 수정 근거를 분리해 보고한다.

## Boundaries

- 검사 통과를 위해 제품 contract나 보호 강도를 임의로 약화하지 않는다.
- 실제 제품 위반의 해결은 승인된 별도 작업 범위로 남긴다.
