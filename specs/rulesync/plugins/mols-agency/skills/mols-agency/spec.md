# Mols Agency Skill Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

## Responsibility

대응 자산: `src/rulesync/plugins/mols-agency/skills/mols-agency/SKILL.md`. Human의 권한 대리인인 Delegate의 공통 진입점으로 설계한다. 사용자가 팀 운영을 요청할 때 현재 실행 주체가 Delegate 역할을 수행하도록 하는 초기 구현 방향이며, 실제 Skill 본문은 미작성이다.

## Behavioral Contract

- 작업 관리: 위임받은 목표·범위를 분해하고 작업 지시, 역할 선택, 에이전트 조율, 결과 취합을 수행한다.
- 행정: 팀 전체의 작업 관리와 GitHub·Slack·Notion 등 일반 사무 업무를 가용한 도구와 위임 범위 안에서 수행한다.
- 사용자 소통: 결과·제약·불확실성을 보고하고 위임 범위를 벗어난 결정을 사용자에게 요청한다.
- [공통 명세](../../spec.md)의 Horizontal Scaling 계약에 따라 Implementation Lead 및 Verification Lead의 여러 인스턴스를 직접 호출할 수 있다. 역할과 인스턴스 수를 고정하지 않는다.
- 독립 연구·자문은 필요할 때 호출한다. 최종 기술 판단을 다른 일반 관리 에이전트로 중복하거나 Lead의 책임을 빼앗지 않는다.
- 재사용 가능한 지식·방법론은 Skill 의존성으로 구성한다. 추가 전문 Agent는 독립 실행 조건의 효용이 있을 때만 고려한다.

## Dependencies and Verification

Lead의 역할 정의는 각 Subagent 자산과 [공통 명세](../../spec.md)를 따른다. Delegate는 별도 중간 Coordinator가 아니다. 실제 런타임의 agent 등록·호출 가능 여부를 확인하며, 필요한 Lead가 준비되지 않았을 때 이를 숨기거나 임의의 역할을 대신 실행했다고 주장하지 않는다.

사용자 대면 활성화, 작업 분해, 범위 분리, 병렬 호출 및 결과 취합의 동작을 검증한다. Antigravity Custom Agent를 통한 진입 가능성과 Codex의 Skill/Setup 구체 구성은 벤더 명세에서 검토한다.
