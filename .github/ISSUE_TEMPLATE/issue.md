---
name: "Issue"
about: "추적할 문제 또는 작업 목표를 정의합니다."
---

(*Summary와 Desired Outcome은 필수입니다. YAML frontmatter는 템플릿 선택기 설정입니다. 최종 본문에는 frontmatter, 작성 안내, 사용하지 않는 선택 섹션을 남기지 않습니다.*)

## Summary

(*작업이 필요한 이유와 현재 상황을 적습니다. 확인된 내용과 불확실한 판단을 구분하고 중요한 판단의 근거를 제시합니다. 확인하지 않은 원인을 단정하지 않습니다.*)

## Desired Outcome

(*완료 후 기대하는 결과를 독립적으로 판정할 수 있게 적습니다. 필수 요구사항과 선택 가능한 접근 방법, 아직 결정되지 않은 사항을 분명히 합니다.*)

(*Bug 또는 결함 주장이 있는 Issue에는 Reproduction과 Evidence를 반드시 포함합니다. Reproduction에는 관련 revision·환경·전제 조건, 최소 입력·실행 절차, 기대 동작과 실제 관찰 결과를 적습니다. 정적 결함은 최소 반례나 위반 계약과 발생 조건으로 재검증할 수 있게 합니다. 미실행·재현 실패·절차 미확인은 그 상태와 이유를 밝히고, 추론한 결과를 관찰 결과처럼 쓰지 않습니다. Evidence에는 확인 가능한 테스트·로그·오류·코드 위치·계약 등 근거를 적거나 연결하며, 근거가 부족하면 미확인 보고로 명시합니다.*)

(*그 외 필요할 때만 추가할 H2 섹션: Acceptance Criteria — 합의된 완료 조건 중 독립적으로 판정 가능한 항목을 체크박스로 작성하고 갱신합니다. Boundaries — 중요한 제약·제외 범위. Context — 판단에 필요한 배경. References — native 관계로 표현되지 않는 관련 Issue·PR·Artifact·문서의 참조. 빈 섹션이나 예시는 남기지 않습니다.*)

(*Issue Type과 필요한 native metadata·관계·상태는 실제 GitHub에서 설정하고 확인합니다. 본문 작성 주도권이 agent에 있을 때만 author:agent 라벨을 설정합니다. 본문에 native 정보를 복제하지 않습니다. 분류·작성 주도권·관계의 적용 기준은 docs/development/github.md를 따릅니다.*)
