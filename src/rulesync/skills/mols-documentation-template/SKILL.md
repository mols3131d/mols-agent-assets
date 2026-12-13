---
name: mols-documentation-template
description: Writing reusable document templates.
targets: ["*"]
---

- 반복되는 목적과 구조가 없으면 template 대신 문서를 직접 작성한다. 적합한 기존 template이 있으면 재사용이나 국소 개선을 우선한다.
- 사람용, agent용, template engine용은 필요한 안내·표현·check가 다르므로 소비 방식에 맞춰 설계한다.
- 여러 사례에서 안정적인 핵심 section만 고정하고, 사례별 자유 서술 여지를 남긴다. 빈 section·중복 요약·boilerplate를 기본값으로 두지 않는다.
- 선택 section과 반복 항목은 정보 유무와 개수에 맞춰 생략·확장되게 둔다. engine이 없는 환경에 실행용 조건문을 강제하지 않는다.
- 바뀌는 정보는 의미 있는 단위의 placeholder로 드러낸다. 문장 조각 분할과 사실처럼 보이는 예시 기본값을 피한다.
- 주석과 작성 안내는 최종 문서에 새지 않도록 처리 방식(잔존/숨김/제거)을 정한다.
- 독자·domain·출력 매체 차이가 크면 거대한 단일 양식 대신 변형이나 국소 확장을 둔다.
- 기존 schema·metadata·tool 예약 구문을 따르되, 특정 engine이나 renderer를 기본 전제로 삼지 않는다.
- 최소·복잡 사례를 대입해 미치환 placeholder, 작성 안내 누출, 빈 section, 근거 없는 기본값이 남지 않는지 확인한다.
