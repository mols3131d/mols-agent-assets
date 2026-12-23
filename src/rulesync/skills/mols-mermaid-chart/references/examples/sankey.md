# Sankey

source에서 target으로 이동량·분배가 핵심이면 Sankey 사용. 값 없이 topology만 중요하면 diagram 사용.

Mermaid 10.3.0은 `sankey-beta` 필요. 11.15.0은 `sankey`도 지원. CSV 행은 첫 열부터 시작. 따옴표 앞 들여쓰기 시 파싱 실패 가능.

```mermaid
sankey-beta
Raw,Validated,80
Raw,Rejected,20
Validated,Published,72
Validated,Quarantined,8
```

## Advanced: Multi-Stage Distribution

source에서 target까지 다단계 분배 시 중간 node 명시. 단계별 값 보존 확인하고, 연결 수 대신 실제 이동량 입력.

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

Sankey 개선 시 node 이름은 source, processing stage, destination처럼 같은 의미 수준 유지. 양 없이 관계만 보여주면 Sankey 쓰지 말고 flowchart나 diagram으로 변경.

## Intermediate: Quoted CSV Fields

comma 포함 label은 CSV quoting 사용.

```mermaid
sankey-beta
"Raw, incoming",Validated,80
"Raw, incoming",Rejected,20
Validated,"Published, trusted",72
Validated,Quarantined,8
```

## Advanced: Label And Node Spacing

Mermaid 11.15.0 이상은 Sankey config로 outlined label과 node spacing 조정 가능. active palette 유지.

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

spacing config는 label overlap 완화 시에만 사용. flow conservation이나 stage meaning 오류를 layout으로 숨기지 말 것.
