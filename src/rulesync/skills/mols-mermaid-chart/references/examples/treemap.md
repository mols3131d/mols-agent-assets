# Treemap

계층별 category 크기와 구성 비율 표시 시 `treemap-beta` 사용. 음수 값이나 깊은 계층에는 사용 금지.

## Basic: Flat Categories

```mermaid
treemap-beta
    title "Storage by domain"
    "HMDA" : 48
    "Reliability" : 27
    "Operations" : 15
    "Metadata" : 10
```

## Advanced: Nested Hierarchy

parent는 값 없이 선언하고 leaf에 같은 단위 값 배치. hierarchy는 indentation으로 표현.

```mermaid
treemap-beta
    title "Storage by domain and artifact"
    "HMDA"
        "Raw" : 28
        "Curated" : 20
    "Reliability"
        "Incidents" : 12
        "Reports" : 15
    "Operations"
        "Logs" : 9
        "Metadata" : 6
```

## Improvement: Limit Depth And Label Length

- 모든 leaf value에 같은 단위와 기준 시점 사용.
- 깊은 hierarchy는 overview와 detail treemap으로 분리.
- 정확한 순위 중요 시 bar chart나 table 사용.

## Intermediate: Value Formatting

비율이나 소수는 renderer가 지원하는 value format 사용. source precision보다 정밀하게 표시 금지.

```mermaid
---
config:
  treemap:
    valueFormat: ".1f"
---
treemap-beta
    title "Storage share (%)"
    "Data"
        "Raw" : 48.4
        "Curated" : 31.6
    "Operations"
        "Logs" : 12.5
        "Metadata" : 7.5
```

formatting은 display만 변경. source value와 단위 유지. target renderer가 option 미지원 시 label이나 companion table에 단위 명시.
