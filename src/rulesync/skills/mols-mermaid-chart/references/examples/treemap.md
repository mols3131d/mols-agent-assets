# Treemap

계층별 크기와 구성비에는 `treemap-beta`를 쓴다. 음수·깊은 계층에는 쓰지 않는다.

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

부모는 값 없이 선언한다. leaf 값은 단위를 맞춘다. 계층은 들여쓴다.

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

- leaf의 단위와 기준 시점을 맞춘다.
- 깊은 계층은 개요·상세로 나눈다.
- 정확한 순위에는 bar나 표를 쓴다.

## Intermediate: Value Formatting

비율·소수는 renderer가 지원하는 형식으로 표시한다. 원자료보다 정밀하게 쓰지 않는다.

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

값·단위는 유지한다. 표시 옵션 미지원 시 label이나 표에 단위를 쓴다.
