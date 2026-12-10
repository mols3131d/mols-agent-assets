# Mols Orchestrator PRD

## Goal

Delegate–Lead 역할과 협업 계약을 네이티브·ADE 환경에서 일관되게 적용한다. 역할 정체성을 실행 방식과 분리하고, 필요한 세션 기능과 최소 컨텍스트를 확보한다.

## Requirements

- L1–L3의 역할 지침은 단일 정본으로 관리한다. 직접 선택과 위임, Native와 Independent 실행 모두 같은 역할 정의를 적용한다. 전문 역할과 필요한 모델·도구 권한을 보존한다. 이름은 역할에 맞게 정규화하며 단일 전문 역할에는 직책 접미사를 붙이지 않는다.
- L1 Delegate는 Human만 선택한다. L2 Implementation Lead는 Human 또는 Delegate가, L3 Verifier·Researcher·Advisor는 Human·Delegate·Implementation Lead가 호출한다. Verifier·Researcher·Advisor는 하위 에이전트 없이 직접 작업한다. L4 Implementation Assistant는 Implementation Lead만 Native로 호출한다.
- 최초 Main Agent에 따라 Delegate Mode 또는 Implementation Mode를 정한다. Human은 L3를 직접 선택·호출하고 기존 L3 세션에서 다른 에이전트의 중계 없이 직접 대화할 수 있어야 한다. 팀과 무관한 L3 단독 요청은 별도 Mode를 요구하지 않는다. Human의 에이전트 직접 대화 및 실행 방식 변경은 Main Agent와 책임을 변경하지 않는다.
- Delegate는 전체 조율과 구현 역할의 수평 확장을, Implementation Lead는 기술 계획·구현·검증과 결과 통합을 책임진다. 구현 중 검증을 Delegate가 중계하지 않는다.
- 에이전트 위임은 명시적 계약·지시·지침의 요구 또는 직접 수행보다 큰 실익에 근거한다. 독립 판단, 컨텍스트 오염 방지, 다른 모델의 활용, 다중·병렬 실행의 효율을 고려하고 불필요한 호출과 조율 비용을 줄인다.
- 리뷰의 수평 확장은 Human 또는 해당 호출 에이전트가 담당한다. 리뷰 목적·대상 범위·포커스·위험에 따라 동일한 Verifier의 독립 인스턴스를 배정하고 검토 공백·중복·상충 발견을 조정한다. 별도 Challenger 역할이나 Verifier의 하위 호출은 두지 않는다.
- 위임된 L2·L3의 실행 컨텍스트는 결과 반환 이후의 컨텍스트 유지·재개, 호출자와 Human의 동일 세션 직접 소통, Implementation Lead에 필요한 하위 호출 기능을 지원해야 한다. Native와 Independent는 계약 충족 여부에 따라 선택한다. 필요한 기능을 지원하지 않으면 해당 위임을 보류한다.
- L1–L3의 역할 정의를 초기화할 때 자신의 파일만 읽는다. 위임·협업의 조율이 필요할 때 공통 계약을 사용하며, 실제 실행 분기와 관련 환경의 컨텍스트만 추가 로드한다. L4는 기존 Native 정의만 적용한다.
- 역할 정본, 실제 런타임의 모델·권한 설정, 전문 workflow의 책임을 구분한다. RPI는 `mols-rpi`가 소유하며 L1·L2의 필요에 따라 별도로 로드한다.
- 지원하지 않는 기능과 권한은 명확히 보고하며 가상의 위임·검증 성공이나 권한 확대로 보완하지 않는다.

## Non-Goals

- 새로운 역할·모델 정책·운영 모드 추가
- 모든 작업의 위임·병렬화·RPI·독립 검토 강제
- 런타임별 도구 사용법 복제, 프로파일 설치, 자체 실행 서버·스케줄러·상태 저장소 구현
- 역할 정본의 수동 복제 및 L4에 대한 역할 초기화 파일 추가

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| Human이 Delegate를 선택 | Delegate 역할 적용, Delegate Mode 유지 |
| Human이 Implementation Lead를 Main Agent로 선택 | Implementation Mode, 해당 역할이 기술 작업을 책임짐 |
| Delegate가 Implementation Lead를 호출 | Delegate Mode 유지; 계약을 충족하는 Native 또는 Independent 사용 |
| 역할 내 단순 작업 | 별도 위임 요구나 비용을 상회하는 실익이 없으면 직접 수행 |
| 명시적 독립 검토 요구 | 비용만을 이유로 생략하지 않음; 호출이 불가능하면 제약 보고 |
| L2가 L3 검증·조사·자문 호출 | 위임 근거와 필요한 세션 계약에 맞춰 실행하고 결과 직접 취합 |
| Human이 위임된 L3에 후속 질문 | 동일 세션에서 직접 대화, Main Agent·Mode·기존 작업 책임 보존 |
| Human의 단독 L3 요청 | 다른 에이전트의 중계 없이 직접 선택·호출; 해당 역할만 적용 |
| Human의 복수 리뷰 요청 | Human이 독립 Verifier의 범위·포커스를 지정하고 결과를 직접 취합 |
| Verifier·Researcher·Advisor | 맡은 전문 업무와 반증을 직접 수행하고 하위 에이전트를 호출하지 않음 |
| 복수 리뷰 | 호출자가 동일 Verifier를 범위·포커스에 따라 독립 배정하고 결과를 취합; 리뷰 내부 계층 없음 |
| Native가 기록 열람만 지원 | L2·L3의 Human 직접 요청 기능으로 간주하지 않음; 적합한 Independent 검토 |
| L4 호출 | Implementation Lead의 Native 호출만 허용; 별도 역할 파일·세션 지속성 요구 없음 |
| 역할 정본 또는 권한 미적용 | 작업·위임을 시작하지 않고 제약 보고 |
| 재요청·실패 | 역할·작업 범위·권한·Main Agent·Mode가 맞는 세션 재사용; 중복 호출 방지 |

## Context Loading Scenarios

| Scenario | Role context | Additional context |
| --- | --- | --- |
| L1 단순 행정 / L2 단독 구현 / L3 단독 전문 업무 | 자신의 `agents/` 파일 | 없음 |
| Delegate·Implementation Lead가 Native로 위임 | 자신의 역할 | Orchestrator, `references/native.md` |
| L2·L3 세션 계약을 Native가 충족하지 못함 | 자신의 역할 | Orchestrator, `references/independent.md` 및 실제 ADE 파일 |
| L2가 단독 RPI 수행 | 자신의 역할 | `mols-rpi` |
| L1이 RPI 단계 전환 조율 | 자신의 역할 | `mols-rpi`, 위임 시 해당 실행 분기 |
| Native 등록용 어댑터로 L1–L3 시작 | 해당 역할 파일 | 위임 전까지 공통 본문과 다른 역할 파일 미로드 |
| 독립 세션에서 L1–L3 시작 | 해당 역할 파일 | 필요한 초기화 경로만; 위임 시 공통 계약 |
| L4 보조 작업 수신 | Native 정의 | 위임 맥락만 |

호출 대상의 상세 역할 지침은 그 대상의 실행 컨텍스트에만 적용한다. 역할 초기화와 오케스트레이션 활성화는 구분하되 런타임이 지원 파일 접근에 진입점 로드를 요구하면 진입점을 사용한다.

## Validation

- 역할 ID, 호출 관계, 등록 어댑터와 역할 파일, 패키지 참조 및 관련 RPI 계약을 대조한다.
- 실제 설치된 런타임에서 역할 파일 접근, Native·Independent 세션 재개, Human·에이전트 직접 요청, 필요한 중첩 호출 및 권한 보존을 확인한다. 문서나 프로파일 이름만으로 실행 계약의 충족을 간주하지 않는다.
