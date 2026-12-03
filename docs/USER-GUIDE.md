---
description: 필요한 Agent Asset, 패턴과 템플릿을 찾아 사용하는 방법을 안내합니다.
---

# User Guide

## Browse

- Agent Assets: [Rules](../src/rulesync/.rulesync/rules/) · [Skills](../src/rulesync/.rulesync/skills/) · [Subagents](../src/rulesync/.rulesync/subagents/)
- Catalog: [Patterns](../catalog/patterns/) · [Templates](../catalog/templates/)

## Direct Use

필요한 자산을 직접 참고하거나 사용하는 도구의 형식에 맞게 가져옵니다. Skill은 지원 파일을 포함해 디렉터리 단위로 가져옵니다.

## Rulesync

[Rulesync](https://rulesync.dyoshikawa.com/)를 사용하는 프로젝트의 루트에서 실행합니다. `rulesync.jsonc`에 사용할 런타임과 자산 유형을 설정합니다.

### Install

```bash
rulesync add mols3131d/mols-agent-assets \
  --path src/rulesync/.rulesync/skills \
  --skills mols-test-design
rulesync generate
```

`mols-test-design`을 원하는 Skill 이름으로 바꿉니다. Rule·Subagent 설치와 기존 source 수정은 [Declarative Sources](https://rulesync.dyoshikawa.com/guide/declarative-sources.html)를 참고합니다.

### Update

```bash
rulesync install --update
rulesync generate
```
