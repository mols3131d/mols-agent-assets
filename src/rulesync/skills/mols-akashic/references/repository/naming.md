# File Naming

언어·프레임워크·도구의 명명 규칙을 우선한다. 그 범위에서 이름순으로 정렬하면 관련 파일이 모이도록 파일명을 짓는다.

## Sort Order

파일을 묶는 기준을 앞에, 묶음 안에서 파일을 구별하는 정보를 뒤에 둔다.

- **대상별로 찾을 때**
  - `routes-generate.py`
  - `routes-validate.py`
  - `skills-generate.py`
  - `skills-validate.py`
- **작업별로 찾을 때**
  - `generate-routes.py`
  - `generate-skills.py`
  - `validate-routes.py`
  - `validate-skills.py`

디렉터리 이름에서 알 수 있는 정보는 파일명에서 생략한다. 긴 접두사가 반복되고 해당 묶음을 자주 따로 찾는다면 접두사를 디렉터리 이름으로 옮긴다.

## Separators

- 하이픈(`-`)으로 의미 단위를 구분한다.
- 언더스코어(`_`)로 한 단위 안의 단어를 구분한다.

`agent_assets-routing_policy.md`는 `agent assets`와 `routing policy` 두 단위로 읽는다.
