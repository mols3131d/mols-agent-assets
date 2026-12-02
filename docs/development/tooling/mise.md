---
description: 이 저장소의 CLI 설치·갱신과 PC별 설정 관행을 확인할 때 사용합니다.
---

# mise

## Setup, Update and Diagnosis

저장소 CLI를 준비할 때는 `mise install --locked uv node rumdl "npm:@biomejs/biome" "npm:rulesync"`를 사용합니다. Python은 [uv](uv.md)로 준비합니다.

## CLI Version Updates

`mise lock --bump`로 잠금을 갱신합니다. Node 갱신 시 Biome과 Rulesync 실행을 확인하고, Biome 갱신 시 `biome.json`의 스키마를 맞춥니다. 설치 범위는 [개발환경 정책](../development-environment.md)을 따릅니다.

## Shared and Local Environment

PC별 PATH 설정은 Git에서 제외된 `mise.local.toml`에 둡니다.
