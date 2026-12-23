# Repository Structure

언어와 도구의 관례를 따르되, 선택할 수 있다면 함께 찾고 수정하는 파일을 기능이나 도메인별로 모은다.

- [파일 이름](naming.md)만으로 관련 파일이 한눈에 들어오면 같은 디렉터리에 둔다.
- 같은 주제의 파일이 4~6개쯤 되면 하위 디렉터리로 묶을지 검토한다. 여러 주제가 섞이거나 전용 데이터가 있으면 더 일찍 묶는다.

## Directory Mirroring

정본에 대응하는 파일은 정본 곁에 둔다. 별도 루트에 두면 정본의 디렉터리 구조를 미러링한다. 루트만 바꾸면 관련 파일이 있는 디렉터리를 찾을 수 있다.

```text
src/billing/invoice/receipt.py
templates/billing/invoice/receipt.html
docs/billing/invoice/receipt.md
tests/billing/invoice/test_receipt.py
```

여러 대상이 공유하는 파일은 공통 기능이나 공개 계약별로 묶는다.

## Directory Guides

디렉터리 이름만으로 용도나 진입점이 모호하면 가까운 README에 무엇을 두고 어디서부터 읽을지 적는다. 같은 자료가 여러 곳에 있으면 정본의 위치를 밝힌다.
