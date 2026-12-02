---
description: 이 저장소의 Python 환경 준비 및 의존성 갱신 절차를 확인할 때 사용합니다.
---

# uv and Python

개발 환경에서는 `.python-version`의 인터프리터를 먼저 설치한 뒤, 개발·테스트 그룹을 프로젝트 `.venv`에 설치합니다.

```bash
mise exec -- uv python install
mise exec -- uv sync --locked --all-groups --no-python-downloads
```

패키지를 갱신할 때는 `mise exec -- uv lock --upgrade`를 사용하고 lock diff를 확인합니다. Python 버전과 의존성 허용 범위는 별도로 변경합니다.
