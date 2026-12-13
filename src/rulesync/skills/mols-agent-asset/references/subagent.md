# Subagent Authoring

Subagent의 핵심은 runtime 설정으로 강제하는 권한, 작업·context 범위, 역할 분리다. provider 중립성이 낮고 실행 cost가 증가하므로, 이 세 가지 이점이 cost를 정당화할 때만 도입한다.

## Permissions and Mechanical Harnessing

- tool 허용·차단 목록, read-only mode, sandbox, 동시 실행 상한처럼 runtime이 지원하는 제약은 자연어 경고 대신 설정 field로 강제한다.
- 변경이 필요 없으면 read-only를 기본으로 두고, 역할에 필요한 최소 tool만 부여한다.
- 파괴적 변경, 배포, 병합, 승인 같은 최종 결정권은 명시적 필요가 없으면 worker에 넘기지 않고 호출자·사용자 경계에 남긴다.
- runtime이 지원하지 않는 격리·차단·병렬성을 prompt만으로 보장한다고 적지 않는다.
- vendor별 field명과 tool 별칭은 결과에 영향을 줄 때 공식 출처를 확인한다.

## Scope and Context Isolation

- 호출 시 전체 대화나 upstream 산출물을 복사해 넘기지 않는다. 맡긴 판단에 필요한 최소 맥락(대상·기준 status, 질문·기대 결과, 허용·제외 범위, 확인된 근거, 미확인 사항)만 전달한다.
- 독립 탐색·검토용 병렬 worker에는 다른 worker의 결론이나 호출자의 선행 가설을 주입하지 않는다.
- 작업 범위, 호출 상한, 종료 조건을 명시해 무한 재시도, deadlock, 순환 위임을 막는다.

## Role, Model Tiering, and Coordination

- 단순 이름 변경, 형식적 단계 분할, 판단 없이 전달만 하는 relay 용도로 Subagent를 만들지 않는다.
- 가벼운 탐색과 심층 설계·검토처럼 요구 model 등급·추론 수준이 뚜렷하게 다를 때 역할을 분리한다. 왕복 호출로 총 cost가 역전되지 않게 점검한다.
- 최상위 직접 선택형(사용자 경계)과 위임 Subagent(호출자 경계)의 역할을 구분한다.
- worker의 선택 신호(`description`)와 실행 시 전달하는 위임 지시문(brief)을 섞지 않는다.
- worker가 직접 결정할 사항과 범위·권한·계약 변경처럼 호출자에게 돌려보낼 결정을 구분한다.
- worker는 결과·후보와 함께 관찰 근거, 실패, 미확인 사항을 반환한다. 중복 제거, 충돌 조정, 최종 판정은 호출자가 맡는다.
