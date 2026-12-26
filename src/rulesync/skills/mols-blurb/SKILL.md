---
name: mols-blurb
description: >-
  Write or revise concise blurbs for discovery, selection, and routing.
  Also use for length-only checks of blurbs such as Skill descriptions.
targets: ["*"]
---

- 목적·대상·차별점, 선택 조건, 사용 전 필수 제약을 명시한다.
- 키워드 나열 대신 소비자의 의도와 표현을 따른다.
- 실행 절차·지시와 소비자에게 무의미한 내부 분류·경로를 뺀다.

## Adjacent Candidates

작성·수정 전 같은 디렉터리·목록과 인접 경로의 후보 문구를 비교한다. 범위 중복·혼동 시 차별점과 제외 조건을 대조해 경계를 명시한다. 미확인 범위는 추정하지 않는다.

## Length Checks

계약 단위로 잰다. 이 단위를 지원하는 프로젝트 도구가 우선이다. 가중 길이 도구는 가중 방식이 계약과 같을 때만 쓴다.

- 검사만 요청받으면 원문을 유지하며 길이와 판정만 반환한다.
- 작성·수정 시 길이 제한이 있으면 최종본을 검사한다. 위반 시 수정 후 재검사한다.

## Scripts

[count-chars.ts](scripts/count-chars.ts)는 grapheme cluster당 1로 센다. CJK 문자와 일본어 장음 부호 `ー`(U+30FC)는 2로 센다.

- `16–512` 통과, `513–1024` 경고, 그 밖은 오류
- `-n`은 가중 길이만 출력
