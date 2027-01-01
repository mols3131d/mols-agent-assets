---
name: mols-blurb
description: >-
  Write or revise concise blurbs for discovery, selection, routing, and
  triggering, such as Skill, Subagent, tool, or catalog descriptions.
  Also use for length-only checks of blurbs. Exclude general prose, marketing
  copy, and full asset or doc edits.
compatibility: Running the bundled length-check script requires Node.js with TypeScript support.
targets: ["*"]
---

길이 검사만 요청받으면 원문을 유지한 채 길이 측정과 판정만 반환한다.

## Discovery & Routing

- 앞부분에 핵심 역할·대상·선택 조건을 둔다.
- 차별점과 사용 전 필수 제약을 명시한다.
- 키워드 나열이나 내부 용어 대신 소비자가 요청하는 작업·상황·의도로 트리거 조건을 쓴다.
- 범위가 넓어 인접 작업까지 잡힐 수 있으면 제외 조건으로 경계를 자른다.
- 실행 절차, 내부 분기, 소비자에게 무의미한 내부 분류와 경로는 뺀다.

## Adjacent Candidates

작성·수정 전 같은 디렉터리·목록과 인접 경로의 후보 문구를 비교한다. 범위가 겹치거나 혼동되면 차별점과 제외 조건을 대조해 경계를 맞춘다. 미확인 범위는 추정하지 않는다.

## Verification

작성·수정 후 최종본을 확인한다. 모호하거나 기준을 벗어나면 수정 후 다시 확인한다.

- 문구만으로 이름을 부르지 않는 대표 요청을 선택할 수 있는지 확인한다.
- 문구만으로 인접·경계 요청을 제외할 수 있는지 확인한다.
- 길이 제한이 있으면 길이를 검사한다.

## Length Checks

계약 단위로 잰다. 해당 단위를 지원하는 프로젝트 도구가 우선이다.

- 별도 계약·도구가 없으면 [count-chars.ts](scripts/count-chars.ts)로 검사한다.
- `count-chars.ts`는 CJK·전각 가중 grapheme 길이를 쓴다. 다른 단위 계약에는 쓰지 않는다.
- 가중 방식이 같고 한도만 다르면 `-n`으로 수치만 얻어 계약 한도와 비교한다.
- 입력은 파일 경로가 아니라 원문 텍스트(`-- <text>`)나 `stdin`으로 넘긴다.
