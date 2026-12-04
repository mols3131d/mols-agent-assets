---
description: DualVantage review subagent family의 아키텍처, 권한 경계, 설계 제약과 확장 기준을 정의합니다.
---

# DualVantage Spec

`src/rulesync/subagents/mols-review-dualvantage*.md` 3개 자산의 공통 아키텍처, 권한 경계, 설계 제약과 변경 기준을 정의한다. 목적과 우선순위는 [prd.md](prd.md), 개별 실행 절차는 각 subagent 정의가 정본이다.

## Architecture and Capabilities

```text
caller / workflow (목표·범위·리뷰 정책·산출물·최종 응답)
                         │
                         ▼
                 DualVantage Root
             최소 context 주입 + 위임
                         │
              ┌──────────┴──────────┐
              ▼                     ▼
          Verifier              Challenger
        독립 근거 검증         독립 반례 탐색
     읽기·검색·비변경 검증      읽기·검색 전용
              └─── 하위 위임 금지 ───┘
                         │
                         ▼
            근거 판정 → caller에 반환
```

- 권한은 책임보다 넓지 않게 제한한다. Root는 context 선별·판정에 필요한 최소 읽기/검색과 두 worker 위임만 가지며, worker의 하위 위임은 차단한다.
- 벤더별 필드와 도구 별칭은 각 runtime 원본에서 해당 도구 계약에 맞춰 유지한다.

## Design Constraints

1. **주입과 탐색 분리**: Root는 적용 가능한 최소 context만 주입한다. 사전 탐색이나 worker 탐색 대행은 금지한다.
2. **참고와 규범 구분**: 검색되거나 전달된 참고 문서는 검증 없이 규범(instruction)으로 승격하지 않는다.
3. **병렬·독립 실행**: 두 worker는 상대 결론이나 Root의 사전 분석 없이 탐색한다. runtime이 병렬 실행을 지원하면 동시에 시작한다.
4. **호출 상한**: 리뷰 1회당 Verifier 최대 1회, Challenger 최대 1회(총 2회)로 제한한다. 자동 재시도나 내부 패스 초기화를 두지 않는다.
5. **누락 노출**: worker 실패, 오래된 기준(stale basis), 도구 부재, 미확인 조건을 성공으로 처리하지 않는다.

## Change Rule and Evolution

- 위 제약이나 [prd.md](prd.md)의 요구사항·우선순위를 바꾸는 수정은 일반 조정이 아니라 **구조 재설계**로 취급하고 사유·대안·새 경계를 먼저 명시한다.
- 새 specialist 추가·교체는 기존 두 역할과 다른 실패 관점, 격리의 품질 이점, 독립 재사용 가치, Root가 대신할 수 없는 탐색 책임, 비용 대비 신호 이득, 명확한 책임 경계를 모두 충족할 때만 허용한다. 체크리스트 분할이나 리뷰어 수 증가는 사유가 아니다.
- 경계 명확화, 중복 제거, 근거 강화, 독립 탐색, 병렬 효율, 전달 단순화로 설명되지 않는 복잡성은 추가하지 않는다.
