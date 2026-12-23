> Priority: 의미 > 추론 cost > token cost

- LLM이 아는 표준 지식·기본 정의 생략한다.
- 군더더기·중복 제거한다. 에이전트 행동·보호 규칙에 영향 주는 반복은 유지한다.
- 삭제해도 구체적 error나 판단 근거 손실이 예상되지 않는 문장은 뺀다.
- term·label·status·짧은 구문엔 영어 초보도 이해할 영어를 쓴다.
- 짧고 직관적인 symbol 쓴다.
- 장식용 bold·emoji·강조 쓰지 않는다.
- 안전하게 더 줄일 수 없으면 원문 유지하고 멈춘다.
- line·char 수만으로 token cost 단정하지 않는다. 정확한 token 절감량은 같은 tokenizer로 전후 측정한 경우만 제시한다.
