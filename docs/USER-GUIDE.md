---
description: 재사용 Agent Asset, 설계 패턴과 템플릿을 찾아 직접 참고하거나 소비 프로젝트에서 사용할 때 안내합니다.
---

# User Guide

이 저장소는 재사용할 Agent Asset의 작성 원본과 설계·운용 지식을 모읍니다. 필요한 항목을 찾아 소비 프로젝트에서 직접 참고하거나 해당 런타임에 설치합니다.

## Find Reusable Content

- **Skills:** [`src/rulesync/.rulesync/skills/`](../src/rulesync/.rulesync/skills/). 각 Skill의 `SKILL.md`에서 선택 기준과 사용 계약을 확인하고, 필요한 `references/`와 `scripts/`도 함께 살펴봅니다.
- **Subagent definitions:** [`src/rulesync/.rulesync/subagents/`](../src/rulesync/.rulesync/subagents/). 대상 런타임의 지원 형식과 실행 방법을 확인한 뒤 사용합니다.
- **Patterns:** [`catalog/patterns/`](../catalog/patterns/README.md). 반복되는 설계·운용 문제에 대한 참고 접근입니다. 프로젝트 정책을 자동으로 대체하지 않으므로 필요에 맞게 선택하고 조정합니다.
- **Markdown templates:** [`catalog/templates/`](../catalog/templates/README.md). 리뷰 문서 양식과 각 양식의 사용 스펙을 함께 참고합니다.

## Read an Asset Directly

설치 없이 Skill을 참고하려면 해당 디렉터리의 `SKILL.md`를 읽고, 본문에서 연결한 지원 파일 중 현재 작업에 필요한 것만 확인합니다. 파일을 다른 프로젝트로 복사하거나 실행할 때는 그 Asset의 라이선스와 명시된 외부 의존성도 확인합니다.

## Install a Skill with Rulesync

소비 프로젝트에서 필요한 Skill을 선택하고 해당 프로젝트의 Rulesync 설정에 추가합니다. 아래 명령은 소비 프로젝트 루트에서 실행합니다.

```bash
rulesync add mols3131d/mols-agent-assets \
  --ref main \
  --path src/rulesync/.rulesync/skills \
  --skills mols-test-design
rulesync generate
```

`mols-test-design`을 필요한 Skill 이름으로 바꿉니다. 다른 소스를 쓸 때는 해당 소스의 작성 경로와 런타임 지원 형식을 확인합니다. 저장소 자체의 설정과 생성 절차는 [`rulesync.jsonc`](../rulesync.jsonc) 및 [개발 문서](DEVELOPMENT.md)를 참고합니다.
