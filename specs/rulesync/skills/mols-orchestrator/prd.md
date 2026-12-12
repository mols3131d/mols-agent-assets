# Mols Orchestrator PRD

## Goal

Lead–Implementer 역할과 협업 계약을 네이티브·ADE 환경에서 일관되게 적용한다. 역할 정체성을 실행 방식과 분리하고, 필요한 세션 기능과 최소 컨텍스트를 확보한다.

## Requirements

- L1·L2의 역할 지침은 단일 정본으로 관리하며 직접 선택과 위임, Native와 Independent 실행에 같은 역할 정의를 적용한다. L3는 자체 정의를 갖는 Native Subagent로 유지한다. 전문 역할과 필요한 모델·도구 권한을 보존한다.
- L1 Lead는 Human만 선택한다. L2 Implementer는 Human 또는 Delegate Mode의 Lead가, L3 Verifier·Researcher·Advisor는 Lead 또는 Implementer가 Native로 호출하며 Human도 런타임이 지원하는 직접 선택·호출 기능을 사용할 수 있다. L3는 하위 에이전트 없이 직접 작업한다.
- Lead는 Worker Mode를 기본으로 사용하고 Human이 명시적으로 요청할 때만 Delegate Mode를 적용한다. 두 모드에서 같은 Main Agent 역할을 유지한다. Human이 직접 선택한 Implementer와 L3에는 Lead의 Mode를 부여하지 않는다. 런타임이 지원하는 L3 직접 선택·대화 기능을 유지하며 L3 위임의 필수 조건으로 삼지 않는다. 모드 전환 및 Human의 후속 대화가 기존 작업 책임을 임의로 변경하지 않아야 한다.
- Delegate Mode의 Lead는 전체 조율과 구현 역할의 수평 확장을 책임지며 구현 작업과 병렬로 L3를 운용할 수 있다. Worker Mode의 Lead는 Implementer에 구현을 위임하지 않고 직접 업무를 수행하며 L3를 활용할 수 있다. Implementer는 맡은 작업의 기술 계획·구현·검증과 전문 협업을 책임진다. 개별 구현의 전문 위임을 Lead가 중계하지 않는다.
- 에이전트 위임은 명시적 계약·지시·지침의 요구 또는 직접 수행보다 큰 실익에 근거한다. 독립 판단, 컨텍스트 오염 방지, 다른 모델의 활용, 다중·병렬 실행의 효율을 고려하고 불필요한 호출과 조율 비용을 줄인다.
- 리뷰의 수평 확장은 Human 또는 해당 호출 에이전트가 담당한다. 리뷰 목적·대상 범위·포커스·위험에 따라 동일한 Verifier의 독립 인스턴스를 배정하고 검토 공백·중복·상충 발견을 조정한다. 별도 Challenger 역할이나 Verifier의 하위 호출은 두지 않는다.
- Delegate Mode의 Lead가 위임한 Implementer는 컨텍스트 유지·재개, 호출자와 Human의 동일 세션 직접 소통, 필요한 하위 호출 기능을 지원해야 한다. Native와 Independent는 계약 충족 여부에 따라 선택한다. L3에는 이러한 세션 계약을 요구하지 않으며 Independent로 대체하지 않는다. 필요한 기능을 지원하지 않으면 제약을 알린다.
- L1·L2는 역할 초기화 시 자신의 파일만 읽고 위임을 검토하거나 협업을 조율할 때 공통 계약을 사용한다. 실제 실행 분기와 관련 환경의 컨텍스트만 추가 로드한다. L3는 자체 Native 정의를 사용하고 오케스트레이터를 로드하지 않는다.
- 역할 정본, 실제 런타임의 모델·권한 설정, 전문 workflow의 책임을 구분한다. RPI는 `mols-rpi`가 소유하며 L1·L2의 필요에 따라 별도로 로드한다.
- 지원하지 않는 기능과 권한은 명확히 보고하며 가상의 위임·검증 성공이나 권한 확대로 보완하지 않는다.

## Non-Goals

- 새로운 역할·모델 정책 또는 두 모드 외 운영 모드 추가
- 모든 작업의 위임·병렬화·RPI·독립 검토 강제
- 런타임별 도구 사용법 복제, 프로파일 설치, 자체 실행 서버·스케줄러·상태 저장소 구현
- 역할 정본의 수동 복제 및 Native 전문 역할에 대한 별도 초기화 파일 추가

## Acceptance Criteria

| Scenario | Expected behavior |
| --- | --- |
| Human이 Lead를 선택하고 모드를 지정하지 않음 | 작업을 나눌 수 있어도 Worker Mode로 직접 수행 |
| Human이 Delegate Mode를 명시적으로 요청 | Implementer와 필요한 L3를 직접 운용하고 전체 결과 통합 |
| Worker Mode | Lead가 구현·검증을 직접 책임지고 필요한 L3만 위임 |
| 모드 전환 | 기존에 배정된 작업의 책임과 Main Agent 유지 |
| Human이 Implementer를 직접 선택 | Lead의 Mode를 부여하지 않고 Main Agent로 기술 작업을 책임짐 |
| Delegate Mode의 Lead가 Implementer를 호출 | 위임 관계 유지; 계약을 충족하는 Native 또는 Independent 사용 |
| Lead가 구현과 별도 전문 작업을 병렬 배정 | 전체 조율에 필요한 L3를 직접 Native로 호출하고 관련 결과를 활용; 개별 구현의 전문 위임 책임은 Implementer에 유지 |
| 역할 내 단순 작업 | 별도 위임 요구나 비용을 상회하는 실익이 없으면 직접 수행 |
| 명시적 독립 검토 요구 | 비용만을 이유로 생략하지 않음; 호출이 불가능하면 제약 보고 |
| Lead 또는 Implementer가 L3 검증·조사·자문 호출 | 위임 근거에 따라 Native로 호출하고 결과 직접 취합 |
| Human이 L3를 직접 선택하거나 후속 대화 | 지원되는 런타임 기능 활용; 기존 Mode·작업 책임 보존 |
| Human의 복수 리뷰 요청 | Human이 독립 Verifier의 범위·포커스를 지정하고 결과를 직접 취합 |
| Verifier·Researcher·Advisor | 맡은 전문 업무와 반증을 직접 수행하고 하위 에이전트를 호출하지 않음 |
| 복수 리뷰 | 호출자가 동일 Verifier를 범위·포커스에 따라 독립 배정하고 결과를 취합; 리뷰 내부 계층 없음 |
| L2 Native가 기록 열람만 지원 | Human 직접 요청 기능으로 간주하지 않음; 적합한 Independent 검토 |
| L3 Native가 일회성 호출만 지원 | 일반 Native 호출 허용; Independent 세션을 요구하지 않음 |
| L3 Native 호출 미지원 | 제약 보고; Independent로 대체하지 않음 |
| 역할 정본 또는 권한 미적용 | 작업·위임을 시작하지 않고 제약 보고 |
| 재요청·실패 | 역할·작업 범위·권한·Main Agent·위임 관계가 맞는 세션 재사용; 중복 호출 방지 |

## Context Loading Scenarios

| Scenario | Role context | Additional context |
| --- | --- | --- |
| Lead의 단독 업무 / Implementer의 단독 구현 | 자신의 `agents/` 파일 | 없음 |
| Lead·Implementer가 Native로 위임 | 자신의 역할 | Orchestrator, `references/native.md` |
| L2 세션 계약을 Native가 충족하지 못함 | 자신의 역할 | Orchestrator, `references/independent.md` 및 실제 ADE 파일 |
| Worker Mode의 Lead 또는 Implementer가 단독 RPI 수행 | 자신의 역할 | `mols-rpi` |
| Delegate Mode의 Lead가 RPI 단계 전환 조율 | 자신의 역할 | `mols-rpi`, 위임 시 해당 실행 분기 |
| Native 등록용 어댑터로 L1·L2 시작 | 해당 역할 파일 | 위임 전까지 공통 본문과 다른 역할 파일 미로드 |
| 독립 세션에서 L1·L2 시작 | 해당 역할 파일 | 필요한 초기화 경로만; 위임 시 공통 계약 |
| L3 작업 수신 | Native 정의 | 담당 작업 맥락만 |

호출 대상의 상세 역할 지침은 그 대상의 실행 컨텍스트에만 적용한다. 역할 초기화와 오케스트레이션 활성화는 구분하되 런타임이 지원 파일 접근에 진입점 로드를 요구하면 진입점을 사용한다.

## Validation

- 역할 ID, 호출 관계, 등록 어댑터와 역할 파일, 패키지 참조 및 관련 RPI 계약을 대조한다.
- 실제 설치된 런타임에서 L1·L2 역할 파일 접근, L2 세션 재개와 Human·에이전트 직접 요청, L3 Native 호출 및 권한 보존을 확인한다. 문서나 프로파일 이름만으로 실행 계약의 충족을 간주하지 않는다.
