# Reporting Defaults

파일로 보고한다. 형식별 `<ext>`를 쓴다(기본 Markdown, `md`).

저장소 루트(저장소 밖에서는 작업 디렉터리) 아래 `.local/<YYYY-MM-DD>/`에 저장한다.

| Attachments | Relative Path |
| --- | --- |
| 없음 | `<NN>-<title>.report.<ext>` |
| 있음 | `<NN>-report-<title>/` 안에 `report.<ext>`와 첨부 파일 |

- 날짜별 순번 `<NN>`은 두 유형이 공유한다. 처음은 `00`, 이후는 저장 직전 최댓값 + 1이다. 최소 두 자리로 쓴다.
- `<title>`에서 경로 구분자를 제외한다.
