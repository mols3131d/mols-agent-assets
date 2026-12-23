# Reporting Defaults

파일로 보고한다. `<ext>`는 보고서 형식에 맞춘다(기본 Markdown, `md`).

저장소 루트(저장소 밖에서는 작업 디렉터리) 아래 `.local/<YYYY-MM-DD>/`에 저장한다.

| Attachments | Relative Path |
| --- | --- |
| 없음 | `<NN>-<title>.report.<ext>` |
| 있음 | `<NN>-report-<title>/` 안에 `report.<ext>`와 첨부 파일 |

- 두 유형은 날짜별 순번 `<NN>`을 공유한다. 첫 순번은 `00`이다. 이후에는 저장 직전의 최대 순번에 1을 더해 최소 두 자리로 쓴다.
- `<title>`에서 경로 구분자를 제외한다.
