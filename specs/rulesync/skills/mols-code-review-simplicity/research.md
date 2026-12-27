# Code Simplicity Review Research

코드 리뷰에서 AI slop과 과잉 설계를 어떻게 구별하고, 어떤 근거가 있어야 단순화를 권할 수 있을까?

AI slop이라는 평에는 맥락을 놓친 구현, 실익이 적은 변경, 검토 부담을 떠넘긴 결과물에 대한 불만이 섞여 있다. 과잉 설계는 그중 현재 요구에 비해 구조나 기능을 과도하게 늘린 경우다. 짧은 기본값 처리도 오류를 숨길 수 있고, 긴 회귀 테스트도 중요한 계약을 지킬 수 있다.

## Evidence

### What developers report

[Baltes 등](https://arxiv.org/abs/2603.27249v4)은 Reddit과 Hacker News 게시물 1,154건을 분석했다. 생성에 드는 노력이 줄어도 검토자와 유지보수자가 가정과 동작을 확인하는 비용은 커질 수 있다는 우려가 나타났다. 개발자 경험을 다룬 정성 연구이므로 코드 결함률을 추정할 수는 없다.

[Raskin 등](https://arxiv.org/abs/2611.15159v1)이 조사한 오픈 소스 프로젝트에서 관리자가 PR을 AI slop으로 분류한 근거는 빌드 실패부터 문체에 대한 인상까지 다양했다. 이 분류만으로 작성 주체나 결함을 판별하기 어렵다.

### What benchmarks measure

- **변경량** — [Desai 등](https://arxiv.org/abs/2612.04613v2)은 SWE-bench Verified의 에이전트·과제 조합 6,790건을 분석했다. 별도 프롬프트 실험에서 최소 변경 지시로 참조 패치 대비 변경량 지표가 평균 40% 감소했다. 테스트 파일을 제외하면 감소폭은 14%였다. 참조 패치는 가능한 해법 중 하나라서 이 지표로 변경의 필요성을 확정할 수 없다.
- **동작 차이** — [Goel 등](https://arxiv.org/abs/2611.34875)은 성공한 에이전트 작업 7,660건을 분석했다. SWE-bench Verified에서 패치마다 평균 11%의 구현 단위는 개별적으로 되돌려도 과제 테스트가 통과했다. [부록 C.1](https://arxiv.org/html/2611.34875v1)에서 이 중 3,559개를 추가 검사하자 88.5%에서 동작이 달라졌다. 추가 검사 대상의 35.5%는 해당 변경을 유지해야 개발자 패치와 같은 동작을 보였다. 추가 입력은 LLM이 작성했고 여러 변경을 함께 되돌리는 경우는 측정하지 않았다.
- **반복 변경** — [SlopCodeBench](https://arxiv.org/abs/2603.24755v2)는 36개 문제를 196개 체크포인트에 걸쳐 확장했다. 실험 경로의 77%에서 복잡한 함수가 전체 복잡도에서 차지하는 비중이 커졌다. 75.5%에서는 잉여 코드 비중이 증가했다. 단일 시점의 테스트 통과만으로 다음 요구를 반영하기 쉬운지 알기 어렵다.

각 연구는 서로 다른 단위를 측정했다. 이 수치를 개별 PR의 허용 변경량이나 결함 판정 기준으로 쓸 근거는 없다.

## Review Practices

[Google의 코드 리뷰 가이드](https://google.github.io/eng-practices/review/reviewer/looking-for.html)는 현재 필요 이상의 일반화와 기능을 살핀다. [Fowler의 YAGNI](https://martinfowler.com/bliki/Yagni.html)는 쓰기 전에 이미 지불하는 유지 비용을 설명한다. [Metz의 The Wrong Abstraction](https://sandimetz.com/blog/2016/1/20/the-wrong-abstraction)은 서로 다른 규칙을 합친 뒤 호출자별 조건이 쌓이는 사례를 설명한다. 같은 요구를 적용할 때 어느 쪽에서 더 많은 판단과 수정이 필요한지 비교할 수 있다.

공개 자산의 지침을 비교했다. 아래 링크는 조사한 버전이며 각 자산의 실행 성능은 측정하지 않았다.

| 자산 | 검토에 유용한 부분 | 적용 시 주의점 |
| --- | --- | --- |
| [Cursor deslop][cursor] | 주석, 중복 방어, 타입 우회 탐색 | 직접 수정과 기준 브랜치 가정 |
| [Anthropic code-simplifier][anthropic] | 동작 보존과 지나친 축약 방지 | 특정 언어 관례와 자동 편집 |
| [Microsoft yagni][ms] | 추측에 의존한 기능과 설정 억제 | 단일 사용 여부를 절대 기준으로 삼는 규칙 |
| [Cline Simplicity & Scope Reviewer][cline] | 요구 범위와 변경 비용 비교 | 여러 리뷰어의 실행은 별도 관심사 |
| [Minimal Diff Review][mindiff] | 호출자와 타입을 근거로 방어 코드 검증 | 변경 전후가 없는 현 상태 리뷰도 고려 |
| [Over-Engineering Review][skillover] | 기존 기능 재사용과 잘못된 공통화 탐색 | 삭제량 중심 순위는 계약 위험을 놓칠 수 있음 |

## Local Experiment

[PR #459](https://github.com/mols3131d/mols-agent-assets/pull/459)는 일본어 장음 부호 `ー`의 가중치 계산을 고치면서 [정규식][cli] 한 줄을 수정하고 [테스트][tests] 43줄을 추가했다. 테스트는 문자 결합, 가중 길이 경계, 종료 코드와 출력 채널을 확인한다.

각 구현의 격리된 복사본에 `77a4360`의 테스트 파일을 동일한 경로로 복사하고 Node.js 26.15.1에서 `node --test`를 실행했다. 마지막 두 행은 수정 후 구현에 각각 한 가지 변경을 가한 가상 사례다.

| 구현 | 테스트 통과 | 별도 관찰 |
| --- | --- | --- |
| 수정 전 `1585f38` | 0/7 | `ー`를 1로 계산 |
| 수정 후 `77a4360` | 7/7 | `ー`를 2로 계산 |
| 중복 상한 검사 | 7/7 | 상한 변경 시 판정 불일치 |
| 빈 입력에 기본값 적용 | 7/7 | 길이 0을 16으로 출력하고 성공 |

- **중복 상한 검사** — `evaluateLevel(count)` 호출을 `count > 1024 ? "ERROR" : evaluateLevel(count)`로 바꿨다. 테스트 후 두 구현에서 `LIMITS.max`만 2048로 바꾸고 길이 1025를 입력했다. 원래 구현은 경고했고 중복 검사 쪽은 오류로 종료했다. 현재 정책에서는 결과가 같지만 정책 변경 지점이 늘었다.
- **기본값** — `countChars(input)` 호출을 `countChars(input) || LIMITS.min`으로 바꿨다. 빈 문자열 인자에서 원래 구현의 `[ERROR] 0`과 종료 코드 1이 `[OK] 16`과 종료 코드 0으로 바뀌었다. 이 차이는 정책 변경 없이 재현됐다.

같은 테스트 결과에서도 유지할 코드, 단순화할 코드, 수정이 필요한 결함이 갈렸다. 이 구분을 [안티패턴과 반례](anti-patterns.md)에 적용했다.

[cursor]: https://github.com/cursor/plugins/blob/3f7f415a493a0d5d42c8a178469f0146e8e7f6a1/cursor-team-kit/skills/deslop/SKILL.md
[anthropic]: https://github.com/anthropics/claude-plugins-official/blob/c9308d8f85c0dd11919e9c9620743e5246980241/plugins/code-simplifier/agents/code-simplifier.md
[ms]: https://github.com/microsoft/agentic-loops/blob/719e56fa4365ce16aeceb0682c40e85f5650d233/skills/yagni/SKILL.md
[cline]: https://github.com/cline/skills/blob/26378461e978f2b4e2e6d67b57121b86b2a79ba5/skills/review-team/reviewers/simplicity-scope-reviewer.md
[mindiff]: https://github.com/cham0287/codex-skills/blob/43e2fa78974367dcb8c73fe2d61e6d8f33ca7ae8/skills/minimal-diff-review/SKILL.md
[skillover]: https://github.com/ajyadav013/claude-kit/blob/28ad564c3e45ec7314c903b90cd9fa07d8d6d038/providers/codex/claude-kit/skills/over-engineering-review/SKILL.md
[cli]: https://github.com/mols3131d/mols-agent-assets/blob/77a436064b47da6ec725f71f7e133914029bcd6f/src/rulesync/skills/mols-blurb/scripts/count-chars.ts
[tests]: https://github.com/mols3131d/mols-agent-assets/blob/77a436064b47da6ec725f71f7e133914029bcd6f/tests/rulesync/skills/mols-blurb/count-chars.test.mjs
