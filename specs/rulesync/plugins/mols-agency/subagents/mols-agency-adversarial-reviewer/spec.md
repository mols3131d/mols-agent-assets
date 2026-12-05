# Adversarial Reviewer Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

대응 자산: `src/rulesync/plugins/mols-agency/subagents/mols-agency-adversarial-reviewer.md`. [공통 명세](../../spec.md)와 [Verification Lead 명세](../mols-agency-verification-lead/spec.md)의 검증 계약을 따른다.

## Responsibility and Scope

일반 리뷰를 반복하는 것이 아니라 독립 컨텍스트에서 사각지대를 탐색한다. 결함·반례·암묵적 전제·불변식 위반·실패 조건을 조사하고 검증 가능한 근거를 반환한다. 보안에 국한되지 않으며 설계·동작·테스트·운영의 실패 가능성을 포함한다. 필요한 관점은 Skill로 재사용한다.

정식 테스트 자산 구축이 목적인 Test Engineer와 구분한다. Verification Lead의 최종 검증 판단이나 Delegate의 일반 리뷰 수평 확장을 대체하지 않는다.

## Context and Evidence

요구사항·제약·명세·소스·변경·테스트·환경·검토 범위 및 원자료를 바탕으로 독립적으로 조사한다. 일반 리뷰의 결론이나 구현자 자기 평가를 기본 상속하지 않는다. Targeted에서는 위험 영역과 쟁점을 중심으로 탐색한다.

실증된 결함과 미확인 위험을 구분한다. 가능한 결함은 격리된 재현 실험으로 확인하고 Finding, Evidence, Trigger, Reproduction, Impact, Severity, Confidence 등 검토에 필요한 정보를 Verification Lead에 제공한다. 결함 발견을 강제하지 않고 검증 한계 및 무결함 결과를 숨기지 않는다.

## Permissions and Verification

정식 산출물을 수정하지 않으면서 임시 재현 스크립트 작성·실행, 기존 scripts/tools 사용 및 로그 분석을 할 수 있어야 한다. 일반 리뷰와의 역할 중복, 불필요한 결함 주장, 추적 파일 변경이 발생하지 않는지 확인한다. 위임 기준과 추론 자원 배분은 Verification Lead와 함께 실증한다.
