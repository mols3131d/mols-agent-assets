---
title: 이 저장소의 자산 사용하기
description: 재사용 가능한 Agent Asset과 패턴·템플릿의 원본 위치 및 Rulesync 설치 경로를 안내합니다.
---

# Using This Repository

## Find Assets

- 재사용 Skill: [`src/rulesync/.rulesync/skills/`](../src/rulesync/.rulesync/skills/)
- 재사용 Subagent: [`src/rulesync/.rulesync/subagents/`](../src/rulesync/.rulesync/subagents/)
- 재사용 패턴: [`catalog/patterns/`](../catalog/patterns/README.md)
- Markdown 템플릿: [`catalog/templates/`](../catalog/templates/README.md)
- 외부 Skill·Plugin 출처: [`skills.json`](../catalog/skills.json) · [`plugins.json`](../catalog/plugins.json)

## Install a Skill with Rulesync

소비 프로젝트에서 필요한 Skill을 추가하고 대상 런타임 설정에 생성합니다.

```bash
rulesync add mols3131d/mols-agent-assets --ref main --path src/rulesync/.rulesync/skills --skills mols-test-design
rulesync generate
```

다른 런타임은 해당 런타임용 원본이나 설치 방식을 확인합니다.

## Read a Skill Directly

런타임 설치 없이 Skill을 참고하려면 [원본](../src/rulesync/.rulesync/skills/mols-test-design/SKILL.md)과 그 Skill의 `references/`, `scripts/` 등 필요한 지원 파일을 함께 읽습니다.
