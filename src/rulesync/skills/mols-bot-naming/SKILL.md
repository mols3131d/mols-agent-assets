---
name: mols-bot-naming
description: Suggest or compare names for bots or AI agents.
compatibility: Node.js with TypeScript support.
targets: ["*"]
---

## Choose candidates

- 봇 역할에 어울리는 일본어 이름을 먼저 찾는다.
- 한국어·영어 이름은 제외한다.
- 그 밖의 언어에서는 한국어 화자가 발음하기 쉬운 이름만 고른다.

## Check typing

- 한글 음차는 2~3음절, 두벌식 입력은 4~7타여야 한다.
- `keys`의 대문자마다 Shift 1타를 더한다. Shift는 열 순서에 포함하지 않는다.
- `columns`는 왼손(`L`) 또는 오른손(`R`)과 열 번호를 나타낸다. ㅠ(`B`)는 `R1`로 계산한다.
- 같은 열을 두 번 연속 쓸 때는 같은 자모만 허용한다.
- 음절 경계에서도 같은 손으로 세 번 연속 입력할 수 없다.

스킬 디렉터리에서 후보의 한글 음차를 한 번에 검사하고 판정별로 확인한다.

```sh
node scripts/check-name.ts --group-by-verdict -o - 사키 렌카 안나 안자
```

## Rank and present

| `verdict` | 예시 | 처리 |
| --- | --- | --- |
| `recommended` | 사키 · 2음절 4타 | 먼저 추천한다. |
| `allowed` | 렌카(ㄴ → ㅋ), 안나(ㄴ → ㄴ) | 타수가 적은 순으로 추천한다. |
| `rejected` | 안자 · 같은 열의 다른 자모(ㄴ → ㅈ) | 제외한다. |

추천할 이름마다 언어, 원어 표기, 한글 음차, 키열, 열 순서, 타수와 역할에 맞는 이유를 제시한다.
모두 탈락하면 `reason`을 바탕으로 탈락 사유를 설명한다.
