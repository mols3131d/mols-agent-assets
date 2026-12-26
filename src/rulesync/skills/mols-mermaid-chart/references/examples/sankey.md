# Sankey

source→target 이동량·분배는 Sankey로, 값 없는 topology는 다이어그램으로 표현한다.

Mermaid 10.3.0은 `sankey-beta`가 필요하다. 11.15.0은 `sankey`도 지원한다. 따옴표 앞 들여쓰기로 파싱이 실패할 수 있어 CSV는 첫 열부터 쓴다.

```mermaid
sankey-beta
Raw,Validated,80
Raw,Rejected,20
Validated,Published,72
Validated,Quarantined,8
```

## Advanced: Multi-Stage Distribution

중간 노드를 명시한다. 연결 수 대신 이동량을 쓴다. 단계별 값 보존을 확인한다.

```mermaid
sankey-beta
Raw,Validated,80
Raw,Rejected,20
Validated,Curated,72
Validated,Quarantined,8
Curated,Published,65
Curated,Monitoring,7
```

## Improvement: Preserve Flow Meaning

노드명은 source, stage, destination처럼 의미 수준을 맞춘다. 관계만 나타낼 때는 flowchart 등을 쓴다.

## Intermediate: Quoted CSV Fields

쉼표가 든 label은 CSV quoting을 쓴다.

```mermaid
sankey-beta
"Raw, incoming",Validated,80
"Raw, incoming",Rejected,20
Validated,"Published, trusted",72
Validated,Quarantined,8
```

## Advanced: Label And Node Spacing

Mermaid 11.15.0 이상은 outlined label과 node spacing 설정을 지원한다. 현재 palette를 유지한다.

```mermaid
---
config:
  sankey:
    labelStyle: outlined
    nodeWidth: 14
    nodePadding: 18
    nodeAlignment: justify
---
sankey
Raw,Validated,80
Raw,Rejected,20
Validated,Published,72
Validated,Quarantined,8
```

간격은 label 겹침 완화에만 쓴다. 흐름 보존·단계 의미 오류를 layout으로 감추지 않는다.
