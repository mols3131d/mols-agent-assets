---
name: mols-blurb
description: >-
  Write or revise concise blurbs for discovery, selection, and routing.
  Also use for length-only checks of blurbs such as Skill descriptions.
targets: ["*"]
---

- 목적·대상·차별점, 선택 조건·사용 전 필수 제약 명시한다.
- 키워드 나열 말고 소비자 의도·표현 따른다.
- 실행 절차·지시, 소비자에게 무의미한 내부 분류·경로 뺀다.

## Adjacent Candidates

작성·수정 전 같은 디렉터리·목록과 인접 경로의 후보 문구 비교한다. 범위 겹치거나 혼동되면 차별점·제외 조건 대조해 경계 명시한다. 미확인 범위 추정하지 않는다.

## Length Checks

계약에서 정한 단위로 길이를 잰다. 해당 단위를 지원하는 프로젝트 도구를 우선한다. 가중 길이 도구는 가중 방식이 계약과 일치할 때만 쓴다.

- 검사만 요청받으면 원문을 바꾸지 않고 길이와 판정만 반환한다.
- 작성·수정 시 길이 제한이 있으면 최종 문구를 검사한다. 기준을 벗어나면 수정 후 다시 검사한다.

## Scripts

[count-chars.ts](scripts/count-chars.ts)는 grapheme cluster당 1, CJK는 2로 센다.

- `16–512` 통과, `513–1024` 경고, 그 밖은 오류
- `-n`은 가중 길이만 출력
