# Overview Rule Spec

요구사항과 Non-goals는 [prd.md](prd.md)를 따른다.

## Scope

대응 자산: `src/rulesync/plugins/mols-agency/rules/overview.md`. 플러그인 공통 운영 원칙의 런타임 적용을 위한 초기 설계이며, Notion의 실행 원칙과 [공통 명세](../../spec.md)에 근거한다. 실제 Rule 본문은 아직 작성하지 않았다.

## Contract

- 직접 수행, 책임 보존, 권한 경계, 독립 판단 및 근거 중심 판단 등 플러그인 범위의 공통 원칙만 제공한다.
- 개별 역할의 실행 절차·모델 설정·판단 알고리즘은 개별 자산을 정본으로 하고 반복하지 않는다.
- Delegate Skill의 활성화와 일반 프로젝트 작업을 구분한다. 플러그인 설치만으로 모든 작업에 팀 운영 절차를 강제하지 않는다.
- 사용자·프로젝트 지침 및 런타임의 권한 정책을 대체하거나 확장하지 않는다.

## Verification and Open Decisions

Rule의 필요성, 적용 범위 및 로딩 시점은 Skill과의 중복 및 벤더 호환성을 확인한 뒤 확정한다. Antigravity는 플러그인 Rule 형식, Codex는 Skill 활성화 또는 별도 지침 설치를 검토한다. 플러그인 캐시의 지침 파일이 자동 적용된다고 가정하지 않는다. 벤더별 계약은 [Antigravity](../../antigravity/spec.md), [Codex](../../codex/spec.md) 명세를 따른다.
