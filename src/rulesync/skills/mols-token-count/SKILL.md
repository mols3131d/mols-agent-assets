---
name: mols-token-count
description: >-
  Count or compare o200k_base tokens in UTF-8 text, including prompts,
  source code, logs, diffs, and documents. Excludes API usage and billing.
compatibility: Requires uv or Python >= 3.10 with tiktoken >= 0.7.
targets: ["*"]
---

# Token Count

```text
uv run scripts/count-tokens.py [--json] [-o PATH] [FILE ...]
```

```sh
uv run scripts/count-tokens.py before.md after.md
git diff | uv run scripts/count-tokens.py --json -o counts.json
```

- 여러 파일은 한 번에 전달하라. 합계는 파일별 토큰 수의 합이다.
- 파일 인자를 생략하면 표준 입력을 읽는다. 공백과 줄바꿈을 보존하라.
- `-o`는 출력 파일을 덮어쓴다. 저장 후 경로를 알려라.
- 전후 비교는 같은 범위에서 하라. 결과는 `o200k_base` 기준으로 보고하라.
