# Hybrid Review

병렬 Standard 리뷰 결과가 없으면 [Parallel Review](parallel.md)를 먼저 수행하라. 병렬 결과로 중간 종합을 시작하라.

1. 종합 결과에서 각 관점이 놓친 조건, 어느 관점에서도 끝까지 확인하지 않은 실패 경로, 여러 리뷰어가 검증하지 않고 받아들인 전제를 찾아라.
2. 판단을 바꿀 수 있는 검증 공백만 남겨라. 공백이 없으면 중간 종합 결과를 최종 결과로 사용하라. 나머지 단계는 생략하라.
3. 한 번의 검증으로 확인할 수 있는 항목을 묶어라.
4. 원래 Scope와 구분해 추가로 검증할 공백과 Standard의 검증 범위를 요청에 명시하라. Standard와 중간 종합의 지적 목록과 결론은 제외하라. [위임 절차](../SKILL.md#delegation)에 따라 해당 공백만 별도 리뷰어에게 Adversarial 방식으로 맡겨라.
5. Adversarial 리뷰어에게 새로 확인한 실패 조건과 근거, 남은 검증 공백을 받아라.
6. 모든 추가 리뷰가 끝나면 Standard와 Adversarial 결과를 함께 최종 종합하라.

예를 들어 Correctness와 Architecture는 충분히 검토했지만 Reliability에서 저장 직후 중단되는 경로를 놓쳤다면, Reliability에만 Adversarial을 적용하라.
