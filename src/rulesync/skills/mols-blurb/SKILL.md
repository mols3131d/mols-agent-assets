---
name: mols-blurb
description: Write concise blurbs for discovery, selection, and routing.
targets: ["*"]
---

- 목적·대상·차별점, 선택 조건과 사용 전 필수 제약을 문구에 명시한다.
- 키워드를 나열하지 말고 소비자의 의도와 표현을 따른다.
- 실행 절차·지시와 소비자에게 무의미한 내부 분류·경로는 뺀다.

## Adjacent Candidates

작성·수정 전에 같은 디렉터리·목록과 인접 경로의 후보 문구를 비교한다. 범위가 겹치거나 혼동될 때는 차별점과 제외 조건을 대조해 경계를 명시한다. 확인하지 못한 범위는 추정하지 않는다.

## Length Checks

길이 제한이 있으면 계약 단위로 최종 문구를 검사한다. 해당 단위를 지원하는 프로젝트 도구를 우선한다. 가중 길이 도구는 가중 방식이 계약과 일치할 때만 쓴다. 기준을 벗어나면 수정 후 재검사한다.

## Scripts

[count-chars.ts](scripts/count-chars.ts)는 grapheme cluster당 1, CJK는 2로 센다.

- `16–512` 통과, `513–1024` 경고, 그 밖은 오류
- `-n`은 가중 길이만 출력
