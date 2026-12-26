{% if show_guide %}

이전 대화를 모르는 사람이 자산을 바꿀 때 놓치기 쉬운 설계 의도만 남깁니다. 구현 절차와 작업 이력은 빼고, 구체적인 행동 사례는 Eval에 둡니다.

제목 아래 항목은 모두 선택 사항입니다. 한두 문장으로 충분하면 `summary`만 채웁니다. 직접 작성할 때는 안내와 빈 항목, 템플릿 표기를 지웁니다.

- `purpose` — 어떤 문제를 해결하려는가?
- `requirements` — 반드시 지킬 제약은 무엇이며, 충돌하면 무엇을 우선하는가?
- `decisions` — 어떤 방안을 선택했고 왜 그렇게 결정했는가?

글보다 관계나 흐름을 이해하기 쉬울 때만 `mermaid_block`에 Mermaid 코드 블록 전체를 넣습니다. 분기는 `flowchart`, 상태 전이는 `stateDiagram-v2`, 역할 간 메시지 순서는 `sequenceDiagram`으로 나타냅니다. 그림과 본문에 같은 설명을 반복하지 않습니다. Mermaid를 지원하지 않으면 목록이나 표를 씁니다.

{% endif %}

# {{ title }}

{% if summary %}

{{ summary }}

{% endif %}

{% if purpose %}

## Purpose

{{ purpose }}

{% endif %}

{% if requirements %}

## Requirements

{{ requirements }}

{% endif %}

{% if decisions %}

## Decisions

{{ decisions }}

{% endif %}

{% if mermaid_block %}

{{ mermaid_block }}

{% endif %}
