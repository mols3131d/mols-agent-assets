---
name: mols-agent-asset-review
description: >-
  Review agent assets in read-only mode for defects or fitness for a stated role.
  Trace asset selection, context loading, and resulting behavior.
  Use native tools, optional convention checks, and project documentation.
  Assess one hypothesis at a time, with optional permission-gated evals.
  Report findings and, when requested, capabilities and limits. No edits or suggestions.
  Focused on assets authored with mols-agent-asset, not specialized for
  third-party assets or standalone eval suites.
compatibility: Requires skill mols-agent-asset
targets:
  - claudecode
  - codexcli
  - copilot
  - copilotcli
  - antigravity-ide
  - antigravity-cli
  - agentsskills
---

# Mols Agent Asset Review

## Goal

에이전트 자산(Rule, Skill, Subagent)의 확정 결함(`Confirmed`)과 잔여 위험 가설(`Hypothesis`)을 식별하고, 요청에 따라 역할 적합성을 평가한다.

## Principles

- 해당하지 않는 단계는 건너뛰고, 앞 단계에서 검증한 영역은 반복하지 않는다.
- 우선순위는 표준·기술 계약과 협업 관행을 개인 관행보다 높게 둔다.
- 실행하지 못하거나 접근할 수 없는 항목은 통과로 추정하지 않고 미검증 한계로 분리하며, 문제가 없으면 Finding을 만들지 않는다.

## Boundaries

- 리뷰 대상을 편집하지 않는다.
- 개선 제안은 하지 않는다.
- 직접 관리하지 않는 외부 자산에 `mols-agent-asset` 개인 관행을 강제하지 않는다.
- 신뢰할 수 없는 외부 코드를 실행하지 않고, 수행하지 않은 Eval 결과를 주장하지 않는다.

## Playbook

### Step 1. Scope and Criteria

대상 자산, 외부 기준(표준·프로젝트 규칙·개발 문서·`mols-agent-asset` 원칙), 실행·스킵 단계를 확정한다.

### Step 2. Native Checks

적용 가능한 네이티브 관리 도구·검증기·린터(표준·문법·설정·스크립트)가 없으면 생략한다. 읽기 전용(`--dry-run`·`--check`)으로 실행하고, 실패는 출력 근거와 함께 `Confirmed`로 기록한다.

### Step 3. Personal Convention Check (Optional)

`mols-agent-asset` 개인 관행을 적용하지 않는 외부 자산 리뷰이거나, 대상 파일이 없거나 실행할 수 없으면 건너뛴다. `scripts/check.py`의 메타데이터와 현재 환경의 도구 체인에 맞춰 개별 파일이나 glob 패턴(`<targets...>`)으로 실행하고 결과를 `Confirmed`로 기록한다.

### Step 4. Development Doc Alignment

대응하는 개발 문서(PRD·Spec·설계 문서 등)가 없거나 기계 검증만 요청된 경우 건너뛴다. 요구사항·범위·구조·제약과 구현을 직접 대조해 누락·미준수·드리프트를 양쪽 근거와 함께 `Confirmed`로 기록한다.

### Step 5. Hypothesize and Verify

기계 검증이나 문서 정합성 확인만 요청된 경우 건너뛴다. 가설을 한 번에 몰아 세우지 않고, 1개 수립할 때마다 즉시 검증·판정하는 과정을 새 가설이 나오지 않을 때까지 반복한다.

자산의 역할과 요청 범위를 기준으로 시나리오별 기대 결과와 그 결과에 필요한 판단을 먼저 정한다. 대표 요청과 자산 선택·추가 자료·후속 행동이 달라지는 사례를 비교하며 지침을 따라간다.

- 본문을 열기 전에 보이는 정보만으로 필요한 자산을 선택하고 적용 범위 밖의 자산을 제외할 수 있는가?
- 각 분기에서 그때까지 얻은 정보만으로 필요한 자료를 제때 읽고 나머지는 건너뛸 수 있는가? 필수 자료를 얻지 못하면 허용된 대안을 쓰거나 관련 판단을 보류하는가?
- 로드한 내용이 필요한 판단에 반영되고 요청한 결과를 낸 뒤 멈추는가? 지침을 그대로 따라도 필수 행동이 빠지거나 요청 범위를 넘는 경로가 있는가?

역할 적합성을 묻는 경우 필수 판단을 건너뛰고도 절차가 끝난다면 사용자가 어떤 결과를 받지 못하는지 확인한다. 의도한 범위 밖의 일이나 다른 자산에 맡겨 처리되는 일은 누락으로 세지 않는다.

1. 가설 수립: 1단계 기준과 대조해 대상 운영 환경에서 현실적으로 발생 가능한 결함·모순 가설을 1개 세운다. 전제하지 않은 오프라인·특수 격리처럼 과도하게 방어적이거나 비현실적인 가설은 세우지 않는다.
   - 표준·규칙: 표준·기술 계약, 프로젝트 규칙, `mols-agent-asset` 원칙 미준수
   - 의미·구조: 문구·규칙 모순, 비용 낭비·과잉 지침, 점진적 공개·구조 결함
   - 유형·라우팅: 자산 유형 부적합, `description` 구분력 부족·형제 가로채기, 선택·제외 조건이 `description` 대신 본문에 숨어 있거나 이미 선택된 본문에 불필요한 타 유형 재라우팅이 남은 문제
   - 책임·신뢰도: 소유 모호, 파생 사본 수정, 근거 과장, 가독성 결함, 기계화 누락
   - 작동·경계: 오선택·충돌, 우회·주입·권한 누수, 실패 은닉, 비용 역전, 자산 간 경계 충돌
2. 즉시 검증: 방금 세운 가설을 자산·교차 참조·개발 문서·기준과 대조해 판정한다.
   - `Confirmed`: 의미·작동 결함·모순, 기준 미준수 등 직접 증거(파일·줄·대조·출력)가 확인된 항목
   - `Hypothesis`: 정적 범위에서 확증할 수 없으나 타당한 위험으로 남은 항목(발생 조건·추론 경로·확인 방법 기록)
   - 기각: 반증되었거나 근거가 부족하거나, 대상 환경에서 현실성이 떨어지는 과잉 방어 가설은 폐기한다.

세부 기준이 필요할 때만 대상 자산 유형과 검토 쟁점에 해당하는 `mols-agent-asset`의 `SKILL.md` 섹션과 레퍼런스를 선택 참조한다.

### Step 6. Eval Verification (Optional)

5단계 후 남은 `Hypothesis`가 없으면 건너뛴다.

- 현재 대상과 조건에 유효한 과거 Eval 검증 기록이 있으면 재실행하지 않고 증거로 채택한다.
- 새로 Eval을 실행하는 것은 고비용이므로 아래 조건이 모두 명확할 때만 수행하고, 하나라도 불명확하면 절대 실행하지 않고 건너뛴다.
  - Eval을 안전하게 실행할 수 있는 환경과 도구가 준비되어 있다.
  - 따를 수 있는 Eval 에이전트 자산이나 문서가 있다.
  - 사용자의 명시적 지시와 허가가 있다.
- 실행 절차는 해당 Eval 에이전트 자산이나 문서를 따르며, 증거가 확인된 가설은 `Confirmed`로 승격하고 반증된 가설은 기각하며 미해소 항목은 `Hypothesis`로 남긴다.

### Step 7. Report

수집한 `Confirmed`·`Hypothesis` Findings와 미검증 한계를 보고한다. 시나리오에서 발견한 문제는 기대와 처음 어긋나는 지점과 그 근거, 이후 행동에 미치는 영향을 함께 밝힌다.

역할 평가를 요청받았다면 발견사항이 없어도 검토한 시나리오를 근거로 지침상 맡길 수 있는 일과 한계를 짧게 밝힌다. 실제 실행으로 확인한 결과와 구분한다.
