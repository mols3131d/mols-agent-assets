# Skill Design

## Steps

1. Examples: 본문을 쓰기 전에 반증 가능한 구체 사례 쌍(`Given` 요청·status → `When` 선택·자료 로드/skip·action → `Then` 관측 결과)을 정의한다. 호출 전(`Select` 적용 사례 vs `Exclude` 인접 반례 → `description`), 호출 후(`Action` & `Branch`), 예외·종료(`Fallback` & `Stop`)를 포함한다. 분기나 상호작용이 복잡하면 Mermaid(`flowchart`, `stateDiagram-v2`, `sequenceDiagram`)로 흐름을 검증한다.
2. Selection: 독립 호출이 필요한 책임은 별도 Skill로 두고, 호출 전 요청과 `description`만으로 구분할 수 있는지 확인한다. 공통 진입점 선택 후에만 필요한 작업은 내부 분기로 두고 필요에 따라 조합한다.
3. Shape: 사례의 분기 복잡도에 비례해 가장 단순한 구조를 선택한다.
   - `Flat Context`: 분기 없이 원칙·기준·문체를 주입할 때 선택한다. `Goal`·`Workflow` 없이 단일 `SKILL.md` 목록으로 적는다.
   - `Flat Playbook`: 분기 없는 단일 목적 절차나 판단 loop일 때 선택한다. 단일 `SKILL.md`에 짧은 선형 step, skip·종료 조건, 경계를 적는다.
   - `Complex`: 실행 중 대상·action·status에 따라 필요한 context와 action이 갈라질 때만 선택한다. `Complex Skills` 기준을 적용한다.
4. Package: 구체 사례들을 통과시키는 최소한의 일반 규칙만 남기고, 실행에 소비되는 file만 package에 둔다.
   - package 안의 경로는 내부 상대 path로 적는다.
   - 호출 trigger는 `description`에만 적는다.
   - 자연어 지침에 특정 script runner를 고정하지 않는다. 반복 기계 작업은 대상 환경의 toolchain으로 독립 실행 가능한 단일 script로 작성해 `scripts/`에 분리한다.
   - 다른 family의 자산에는 의존하지 않는다. 불가피하면 외부 의존과 일부 흡수 중 더 단순한 쪽을 택한다. 필수 선행 skill이나 runtime 전제는 `compatibility`에 명시한다.

## Complex Skills

- 성격에 맞는 구조 패턴을 선택한다.
  - `Router`형: 공통 원칙·경계만 `SKILL.md`에 둔다. 대상 유형이나 요청 action별 플레이북은 `## References`에서 선택 로드한다.
  - `Branching Playbook`형: 실행 흐름(`분기 판별 → 조건부 로드 → 분기별 action → 종료`)을 `SKILL.md`의 뼈대로 둔다. 각 분기 step에서 필요한 자료나 동적 조회만 호출한다.
- 상세 자료를 열기 전에 요청, 대상, 현재 status로 분기를 먼저 확정한다.
- `Progressive Disclosure`로 현재 분기에 필요한 최소 context만 적시에 로드한다.
- 모든 하위 link와 조회 command에는 진입 조건과 skip 조건을 함께 적는다.
- 분기가 단순하고 기준이 안정적이면 정적 `references/` file이나 특정 section만 읽는다.
- 조건 조합이 많거나 환경·입력·status에 따라 맥락이 달라지면 정적 문서를 늘리지 않는다. CLI(`--help`, status·schema·catalog 조회)나 filter script로 현재 분기 조각만 동적 조회한다.
- 로드한 정보가 쓰이는 판단, 필수 자료 부재 시 대안·보류 조건, 멈출 결과를 각 분기에 명시한다.
- 상위 층(`description`, `SKILL.md`)과 하위 층(`references/`) 사이에 같은 내용을 요약 복제하지 않는다.
- 읽을 범위를 좁혀주지 못하고 다음 문서만 가리키는 중간 경유 문서나 연쇄 link는 제거한다.

## Diagnosis and Correction

- 기존 Skill을 교정할 때는 실패한 구체 사례에서 일회성 조건과 지속 요구를 먼저 구분한다.
- 요청부터 실제 action까지 근거를 따라 처음 어긋난 지점(`description` 선택·제외 vs 하위 자료 로드 시점 vs 분기별 종료 조건)을 찾는다.
- 올바른 지침이 이미 있는데도 오동작했다면 경고를 덧붙이기 전에 다른 action을 유도한 진입점, 기본값, 예제를 먼저 고친다.
