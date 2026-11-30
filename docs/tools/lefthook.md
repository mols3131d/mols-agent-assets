---
title: Lefthook
description: Lefthook의 Git hook 설정과 설치·공유 hooksPath 보호 경계를 확인할 때 사용합니다.
---

# Lefthook

Lefthook은 로컬 Git hook을 관리합니다. hook 구성은 [`lefthook.yml`](../../lefthook.yml), 버전은 [`mise.toml`](../../mise.toml)과 [`mise.lock`](../../mise.lock)이 소유합니다.

현재 `no_tty: true`로 비대화형 실행을 사용하며 pre-push에서 결정론적 테스트를 실행합니다. pre-commit 동기화·품질 검사와 commit-msg 자동 검사는 제공하지 않습니다. 일반 소스 파일을 자동으로 수정하거나 stage하지 않습니다.

Hook 설치는 선택 사항입니다. 공유 `core.hooksPath`와 기존 hook을 확인하고 별도 승인 후 `lefthook install`을 실행합니다. hook 통과가 remote write와 PR의 검증을 대신하지 않습니다. [CI](../development/ci.md), [VCS / Git](../development/vcs-git.md)의 경계를 따릅니다.

## Official Sources

- [Configuration](https://lefthook.dev/configuration/)
- [Install command](https://lefthook.dev/usage/commands/install/)
