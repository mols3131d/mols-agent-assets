---
description: 개발 도구의 설정 파일과 설치·갱신·복구 절차를 찾을 때 사용합니다.
---

# Development Tooling

| 대상 | 설정과 잠금 |
| --- | --- |
| 개발 CLI와 공통 task | [mise.toml](../../../mise.toml), [mise.lock](../../../mise.lock) |
| Python과 개발 패키지 | [.python-version](../../../.python-version), [pyproject.toml](../../../pyproject.toml), [uv.lock](../../../uv.lock) |
| Markdown 포맷·lint | [.rumdl.toml](../../../.rumdl.toml) |
| Biome 포맷·lint | [biome.json](../../../biome.json) |
| 외부 자산과 생성 대상 | [rulesync.jsonc](../../../rulesync.jsonc), [rulesync.lock](../../../rulesync.lock), [재사용 자산용 설정](../../../src/rulesync/rulesync.jsonc) |

## 운영 절차

- CLI 설치·갱신·복구는 [mise](mise.md)를 따릅니다.
- Python 환경 준비와 패키지 갱신은 [uv·Python](uv.md)을 따릅니다.
- 외부 자산 설치와 생성은 [Rulesync](rulesync.md)를 따릅니다.
- 변경 파일의 포맷 검사는 [Formatting](../formatting.md)을 따릅니다.
- 환경 격리와 설치 범위는 [Development Environment](../development-environment.md)를 따릅니다.
- GitHub에서 민감 데이터를 제거할 때는 [민감 데이터 제거 런북](github-sensitive-data-removal-runbook.md)을 따릅니다.
