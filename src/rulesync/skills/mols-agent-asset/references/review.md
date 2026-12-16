# Agent Asset Review Playbook

`SKILL.md`와 검토 대상 유형의 reference([rule.md](rule.md), [skill.md](skill.md), [subagent.md](subagent.md) 중 해당 항목)를 기준으로 확정 결함(`Confirmed`), 근거 뒷받침 위험(`Supported`), 미검증 가설(`Hypothesis`)을 read-only로 검증한다.

## Boundaries

- 리뷰 대상을 편집하지 않는다.
- 개선 제안은 하지 않는다.
- 개발 문서의 존재를 기본 전제로 가정하지 않는다. 대상 repo가 명시적으로 요구하지 않는 한 개발 문서 부재 자체는 결함으로 판정하지 않는다.
- 표준·런타임 계약·대상 repo 규칙 위반만 보편 결함으로 판정한다. 직접 관리하지 않는 제3자 외부 자산에는 `mols-agent-asset` 고유 설계·문체 관행(STL 문체, `Flat`/`Complex` 섹션 구성 등)을 결함으로 강제하지 않는다.
- 신뢰할 수 없는 외부 code를 실행하지 않는다. 수행하지 않은 Eval 결과를 주장하지 않는다.
- 실행하거나 확인하지 못한 항목은 미검증 한계로 분리한다. 문제가 없으면 억지 Finding을 만들지 않는다.

## Steps

1. Native Checks: 적용 가능한 linter·validator·generator가 있으면 read-only(`--check`, `--dry-run`)로 실행한다. 실패는 출력 근거와 함께 `Confirmed`로 기록한다. 적용 도구가 없으면 skip한다.
2. Dev Doc Check: 기계 검증만 요청되었거나 대응 개발 문서가 존재하지 않으면 skip한다. 개발 문서가 존재하거나 리뷰 대상에 포함되면 [Development Docs](dev-docs.md)를 읽어 문서 자체 결함과 자산 정합성을 평가한다.
3. Example-Based Trace & Hypothesis Loop: 기계 검증만 요청된 경우 skip한다. 반증 가능한 구체 사례 쌍(`Given` 맥락·요청 → `When` 선택·로드/skip·action → `Then` 관측 결과, 제외·경계 반례 포함)을 세워 지침을 대입하고 기대와 처음 어긋나는 지점을 추적한다. 역할 적합성 평가를 요청받았으면 필수 판단 누락으로 받지 못하는 결과와 의도된 비목표·타 자산 위임 항목을 구분해 기록한다.
   - 단건 가설 판정: 현실적인 결함·모순 가설을 1개 세울 때마다 즉시 증거와 대조해 아래 세 등급 또는 기각으로 판정하며 새 가설이 없을 때까지 반복한다.
     - `Confirmed`: 런타임 실행 없이도 직접 증거(도구 실패, 문구 모순, 깨진 link·고아 file, 명세 불일치)만으로 위반이 반박 불가능하게 확정된 항목.
     - `Supported`: 지침·구조 안에 문제를 유발하는 구체적 정적 단서와 인과 경로가 확인되었으나, 실제 발현 여부는 모델·런타임 해석에 좌우되는 항목.
     - `Hypothesis`: 정적 단서만으로는 부족하며 특정 외부 환경·입력 가정 하에서만 성립 가능한 미검증 가설(발생 조건·추론 경로·확인 방법 기록).
     - 기각: 반증되거나 정적 단서조차 없는 추측은 폐기한다.
   - 공통 점검: 자산 유형 적합성, 의미·규칙 모순, 흩어진 예외, 파생 사본 수정, vendor 동작의 보편 가정(및 내부 관리 자산인 경우 STL 문장·term 명확성)을 확인한다.
   - Rule 점검: 기계 강제 규칙 중복 기재, 전역 상시 context 오염, `glob` 범위의 과탐·미탐, 의미 기반 규칙 오배치, 중복 정리 시 안전 경계·예외 훼손을 확인한다.
   - Skill 점검: `description` 선택·제외 구분력, 권한 격리의 Skill 분할 오용, 분기별 `Progressive Disclosure`·skip 조건, 상·하위 요약 복제·경유 link·고아 file, 자연어 지침 내 runner 고정, 종료·대안 조건, `compatibility` 누락을 확인한다.
   - Subagent 점검: 격리 실익 없는 relay·cost 역전, 설정 field 대신 prompt 의존·과장, 최종 결정권 누수, `description`과 brief 혼재, 과도한 맥락 복사·선행 편향 주입, 호출 상한·종료·에스컬레이션 부재를 확인한다.
4. Optional Eval: 런타임 확인이 필요한 `Supported` 또는 `Hypothesis`가 없으면 skip한다. 현재 대상·조건에 유효한 기존 Eval 기록을 먼저 재사용한다. 새 Eval은 안전한 환경, 따를 Eval 문서, 사용자의 명시적 지시와 승인이 모두 명확할 때만 실행하며, 결과에 따라 `Confirmed`로 승격하거나 기각한다.
5. Report: `Confirmed`, `Supported`, `Hypothesis`, 미검증 한계를 근거(file·line·출력)와 행동 영향과 함께 보고한다. 역할 평가를 요청받았으면 검토한 구체 사례를 근거로 맡길 수 있는 일과 한계를 실제 실행 결과와 구분해 밝힌다.
