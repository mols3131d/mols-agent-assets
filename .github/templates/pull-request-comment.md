(*결론과 현재 상태를 첫 문장에서 전달합니다. 관찰된 사실, 주장·추정·추론·의견과 권고·제안·요청·지시·합의된 결정을 구분합니다. 중요한 사실·판단은 근거에 연결하고, 결함 주장은 재현 방법 또는 정적 재검증 방법과 증거를 제시하거나 기존 기록에 연결합니다. status는 판단에 필요할 때만 사용하고, 없는 상태를 만들지 않습니다. 실제 후속 행동과 근거가 없으면 선택 섹션을 생략합니다. 새 H3 제목은 긴 섹션의 탐색성을 개선할 때만 추가합니다.*)

{% if status %}
**{{ status }}**

{% endif %}
{{ message }}

{% if next_actions %}
## Next Actions

(*Next Actions는 합의된 범위에서 실제 완료를 추적할 후속 작업만 넣습니다. 미승인 제안·요청이나 안내는 본문 메시지에 적고 결정된 작업처럼 표현하지 않습니다.*)
{% for action in next_actions %}
- [ ] {{ action }}
{% endfor %}
{% endif %}

{% if evidence %}
## Evidence

{% for item in evidence %}
- {{ item }}
{% endfor %}
{% endif %}

(*작성 주도권이 agent에 있는 Comment에는 author를 본문 끝의 fenced yaml로 기록합니다. 판단 기준은 docs/development/github.md를 따릅니다.*)
{% if author %}
```yaml
author:
{% for item in author %}
  - {{ item }}
{% endfor %}
```
{% endif %}
