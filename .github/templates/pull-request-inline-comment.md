(*GitHub UI가 path와 line을 보여주므로 위치를 반복하지 않는다. 한 comment에는 가능한 한 하나의 구체적 finding만 다룬다. 확인된 결과와 불확실한 판단을 구분한다. 결함 finding에는 최소 재현 조건·절차·기대/관찰 결과(정적 결함은 반례 또는 위반 경로)와 확인 가능한 Evidence를 제시한다. 재현 여부와 불확실성을 밝히고, 미실행 시 추론한 결과를 관찰 결과와 구분한다. 미확인 의심을 확정 결함으로 단정하지 않는다. `importance`는 `🔴 Critical` / `🟠 High` / `🟡 Medium` / `🔵 Low` 중 하나를 그대로 사용한다. Impact와 Required Change를 먼저 두되, Required Change는 계약·요구사항 충족에 필요한 결과로 한정하며 특정 구현은 계약상 필요할 때만 필수로 지정한다. Evidence에는 근거 또는 직접 확인 가능한 참조를 남긴다. Suggestion은 선택 가능한 권고·대안으로 표시하며 Required Change와 같은 내용을 반복하지 않는다.*)

{% if importance %}
**{{ importance }}**

{% endif %}
{{ message }}

{% if impact %}
**Impact:** {{ impact }}
{% endif %}

{% if required_change %}
**Required Change:** {{ required_change }}
{% endif %}

{% if reproduction %}
**Reproduction**

{{ reproduction }}
{% endif %}

{% if evidence %}
**Evidence**

{% for item in evidence %}

- {{ item }}
{% endfor %}
{% endif %}

{% if suggestion %}
**Suggestion:** {{ suggestion }}
{% endif %}

(*작성 주도권이 agent에 있는 inline review comment에는 `author`가 필요합니다. 판단 기준은 docs/development/github.md를 따릅니다.*)
{% if author %}

```yaml
author:
{% for item in author %}
  - {{ item }}
{% endfor %}
```

{% endif %}
