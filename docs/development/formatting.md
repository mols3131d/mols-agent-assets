---
description: 파일의 표현 정규화와 formatter의 실행 경계를 확인할 때 사용하는 정책입니다.
---

# Formatting

Formatting은 파일의 표현을 repository convention에 맞게 정규화하는 write 작업입니다. 의미나 계약의 검증을 대신하지 않습니다.

| 대상 | Formatter |
| --- | --- |
| Python | Ruff |
| Markdown | rumdl |
| JSON·JSONC·JavaScript·TypeScript 계열 | Biome |

일상 작업에서는 각 도구에 필요한 파일만 전달합니다. `mise run format`은 저장소 전체를 수정할 수 있으므로 명시적인 repository-wide 정리에만 사용합니다. 변경 범위 밖의 파일을 자동으로 수정하지 않습니다.

CI의 검증은 읽기 전용이어야 합니다. 현재 변경 파일 전용 품질 검사와 pre-commit 품질 검사는 제공하지 않습니다. 실행한 검사와 미검증 범위를 구분합니다. 검증의 blocking 여부는 [Continuous Integration](ci.md)이 소유합니다.
