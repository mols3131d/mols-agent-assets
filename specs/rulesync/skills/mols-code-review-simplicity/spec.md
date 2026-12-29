# Mols Code Review Simplicity

호출자가 단순성만 검토하거나 조율자가 이 관점을 따로 배정할 수 있도록 [독립 Skill](../../../../src/rulesync/skills/mols-code-review-simplicity/SKILL.md)로 제공한다. 범위·권한·보고 방식은 [공통 리뷰 계약](../mols-code-review/prd.md)에 맡겨 같은 리뷰에 두 가지 절차가 생기는 일을 막는다.

[조사](research.md)에서 다룬 징후는 맥락에 따라 정반대의 판단으로 이어진다. [안티패턴](anti-patterns.md)을 배포용 금지 목록으로 쓰면 오탐을 유도하므로 판정이 갈리는 조건은 [Eval](../../../../evals/rulesync/skills/mols-code-review-simplicity/tests.yaml)에 둔다.

일반 리뷰에서도 변경 비용을 고려한다. 이 확장을 따로 두는 이유는 같은 결과를 이미 제공하는 경로와 복잡성을 만든 원인을 찾는 데 검토 시간을 집중하기 위해서다. 제시된 사실로 판단하는 능력과 직접 근거를 찾는 능력을 구별할 수 있도록 [패치와 주변 구현](../../../../evals/rulesync/skills/mols-code-review-simplicity/fixtures/catalog/)을 기대 결과와 분리했다.
