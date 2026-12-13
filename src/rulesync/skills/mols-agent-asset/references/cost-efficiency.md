# Cost Efficiency

정확도와 안전 경계를 유지하면서 token·추론·탐색 cost를 줄인다. 단계별 로드와 분리·통합 기준은 [Progressive Loading](progressive-loading.md)을 따른다.

## Three Cost Axes

| Cost | Goal | Main Actions |
| --- | --- | --- |
| Token | 불필요한 분량 축소 | 상시 로드 최소화, 군더더기·표준 지식 복제 제거 |
| Reasoning | 해석 부담 축소 | 명확한 term, 충돌 rule과 흩어진 예외 제거 |
| Search | 빠른 접근 | 역할별 배치, 깨진/빈 link 제거, 과도한 분할 금지 |

## Mechanical Delegation and Cost Gating

- 검증, formatting, path·link check, parsing 같은 반복 기계 작업은 native tool이나 동봉 script에 위임한다.
- 의미 판단이 필요한 영역만 자연어 자산으로 남긴다. 의미 검사를 불안정한 문자열 검사로 억지 기계화하지 않는다.
- 자연어 지침에 특정 runner를 고정하지 않는다. script metadata와 대상 환경의 toolchain을 따른다.
- 고비용 실행은 대상과 조건이 유효한 기존 검증 기록을 먼저 재사용한다.
- 새 고비용 실행은 환경이 안전하고 기준이 명확하며 사용자가 명시적으로 지시·승인한 경우에만 수행한다.

## Cost vs Safety Trade-Off

- 길이, line 수, file 수만으로 cost 문제를 단정하지 않는다.
- cost 절감을 이유로 필수 안전·권한 경계나 의도된 예외를 삭제하지 않는다.
