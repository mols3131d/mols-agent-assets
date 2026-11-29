## Summary

(*검토 결론과 결정적 근거부터 적습니다. GitHub Review decision은 반복하지 않습니다. 확인된 결함, 근거에서 도출한 추론, 미검증 의심·위험, 의견을 구분하고 판단의 한계를 요약합니다. Finding의 유무는 Findings에서 명시합니다.*)

{{ summary }}

{% if scope %}
## Scope

(*일부 범위만 검토했거나 검토 기준이 달랐을 때만 작성합니다.*)
{% for item in scope %}
- {{ item }}
{% endfor %}
{% endif %}

## Findings

(*Summary·Findings는 필수입니다. 각 finding에는 영향을 발생시키는 조건과 재현·재검증 방법 및 확인 가능한 증거가 필요합니다. runtime 문제는 최소 입력·환경·절차·기대 동작과 관찰 결과를, 정적 결함은 최소 반례 또는 코드·계약의 위반 경로를 제시합니다. 실제 재현 여부와 근거의 한계를 명시합니다. 실행하지 않았다면 추론한 결과와 그 근거를 관찰 결과와 구분합니다. 근거가 부족한 의심은 확정 finding 대신 Remaining Risks에 기록합니다. Required Change는 계약·요구사항 충족에 필요한 결과이며 특정 구현은 계약상 필요할 때만 필수로 지정합니다. 권고·제안은 Suggestions로 분리합니다. 문제가 없다면 확인된 범위에서 발견되지 않았음을 명시합니다. 긴 Finding에만 H3를 사용하고 inline finding은 중복하지 않습니다.*)
{% if findings %}
{% for finding in findings %}
**{{ finding.importance }} · F{{ loop.index }} — {{ finding.title }}**

**Impact:** {{ finding.impact }}

{% if finding.required_changes %}
**Required Change**

{% for change in finding.required_changes %}
- {{ change }}
{% endfor %}
{% endif %}

**Reproduction**

{{ finding.reproduction }}

**Evidence**

{% for item in finding.evidence %}
- {{ item }}
{% endfor %}

{% if finding.locations %}
**Location**

{% for location in finding.locations %}
- {{ location }}
{% endfor %}
{% endif %}

{% if finding.uncertainty %}
**Uncertainty:** {{ finding.uncertainty }}
{% endif %}

{% endfor %}
{% elif has_inline_findings %}
See inline review comments for findings.
{% else %}
No findings identified in the reviewed scope.
{% endif %}

{% if validation %}
## Validation

(*검증의 충족 여부를 체크박스로 표시합니다. check.passed는 검증 기준이 확인되어 충족되었을 때만 true입니다. 실패·미검증은 [ ]로 두고 evidence에 구체적인 사유를 남깁니다. Pass·Fail·Not Verified 상태 아이콘은 중복 기재하지 않습니다.*)
{% for check in validation %}
{% if check.passed %}
- [x] `{{ check.name }}`: {{ check.evidence }}
{% else %}
- [ ] `{{ check.name }}`: {{ check.evidence }}
{% endif %}
{% endfor %}
{% endif %}

{% if suggestions %}
## Suggestions

(*선택적 개선 권고·제안 및 그 이유를 적습니다. 의견, 요청 또는 제안을 합의된 후속 작업이나 필수 수정으로 표현하지 않습니다.*)
{% for suggestion in suggestions %}
- {{ suggestion }}
{% endfor %}
{% endif %}

{% if remaining_risks %}
## Remaining Risks

(*미검증 의심·위험은 그 근거, 불확실성 및 필요한 확인 방법을 구분해 적습니다.*)
{% for risk in remaining_risks %}
- {{ risk }}
{% endfor %}
{% endif %}

(*작성 주도권이 agent에 있는 Review에는 author가 필요합니다. 해당 diff를 검토한 경우 base/head revision도 기록합니다. 판단 기준은 docs/development/github.md를 따릅니다.*)
{% if author or revision %}
```yaml
{% if author %}
author:
{% for item in author %}
  - {{ item }}
{% endfor %}
{% endif %}
{% if revision %}
revision:
  base: {{ revision.base }}
  head: {{ revision.head }}
{% endif %}
```
{% endif %}
