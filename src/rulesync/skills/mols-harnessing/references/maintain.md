# Harnessing Maintenance

## Steps

1. 원래 보호 대상 contract, 현행 contract 정본, harness 설정·실행 결과·변경 이력 대조하라. code 구현 변경만으로 새 contract 추론하지 마라.
2. 원인을 실제 제품 위반, 승인된 contract 변경, 검사기 구현 결함, 적용 scope 누락, tool·환경 문제로 구분하라. 실제 제품 위반을 검사기 오류로 간주하지 마라.
3. contract·exception 정본 기준으로 필요한 harness와 실행 entry point 연결만 갱신하라. 구조 이동, 새 영역 추가, tool 버전 변경에 따른 적용 scope·관계 분석 범위 변화 확인하라.
4. 기존 exception과 `Ratchet` 기준 검토해 승인된 contract 변경만 반영하라. 검사 실패 없애려 exception 확대하거나 기존 위반 기준 재설정하지 마라.
5. 의도한 효과에 해당하는 기존 사례와 변경된 contract·실행 경로 재검증하라.
6. contract 변경 근거와 harness 수정 근거 분리해 보고하라.

## Boundaries

- 검사 통과 위해 제품 contract나 보호 강도 임의로 약화하지 마라.
- 실제 제품 위반 해결은 승인된 별도 작업 범위로 남겨라.
