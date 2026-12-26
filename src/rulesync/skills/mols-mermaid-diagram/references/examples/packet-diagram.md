# Packet Diagram

> `packet` 현재 syntax와 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

패킷·이진 헤더 등 **고정·연속 비트 구조**의 필드 경계는 `packet`으로 표시한다. 프로토콜의 비트 위치·폭을 임의로 옮기거나 원문보다 정밀하게 쓰지 않는다.

가변 길이·조건부 필드·재귀 payload·임의 offset 의존성이 핵심이면 Packet 하나로 단순화하지 않는다. 표·상태 및 흐름 설명·명세 발췌가 더 정확할 수 있다.

## Basic: Explicit Bit Ranges

```mermaid
---
title: "Compact message header"
---
packet
    0-3: "Version"
    4-7: "Flags"
    8-15: "Message Type"
    16-31: "Payload Length (bytes)"
```

양 끝을 포함하므로 `0-3`은 4비트다. bytes, words, seconds 등 의미 있는 단위는 레이블이나 본문에 보존한다.

## Contiguity Is Part Of The Model

현재 문법은 처음부터 **연속된 필드**를 요구한다. 배치용 공백·중복은 두지 않는다.

- 명시한 범위가 다음 필드 첫 비트와 바로 이어지는지 계산한다.
- `+N`은 앞 필드 직후의 연속 N비트다. 원문에 폭의 근거가 있을 때만 쓴다.
- 원문이 예약·미사용으로 지정한 공백만 `Reserved` 등으로 표시한다.
- bit 64부터 발췌해도 실제 offset을 `0`으로 바꾸지 않는다. 상대 offset은 절대 offset과 구별되도록 범위를 밝힌다.
- 공백의 뜻이 불분명하면 예약 필드를 만들지 않는다. 표나 명세 발췌를 쓴다.

파서는 불연속·역순 범위·폭이 없는 필드 등을 감지해도 원문 명세와 대조하지 않는다.

## Advanced: Fixed Header, Variable Payload Boundary

프로토콜이 128-bit 고정 헤더를 정의하고 `112–119`를 예약 비트로 명시했다고 가정한다.

```mermaid
packet
    title Versioned event header
    +4: "Version"
    +4: "Flags"
    +8: "Message Type"
    +16: "Schema ID"
    +32: "Sequence Number"
    +32: "Produced At (seconds)"
    +16: "Payload Length (bytes)"
    +8: "Reserved"
    +8: "Header Checksum"
```

bit 128 이후라도 실행 중 길이가 정해지는 payload는 폭을 고정하지 않는다. `Payload Length`가 실제 크기를 정하며 그림은 고정 헤더까지만 다룬다고 밝힌다.

## Row Wrapping Is Presentation

긴 필드가 여러 줄에 걸쳐 보여도 한 필드다.

- 줄바꿈을 byte·word·checksum·프로토콜 계층 경계로 보지 않는다.
- 폭을 줄이려고 범위를 나누거나 다른 필드처럼 레이블을 복제하지 않는다.
- 32-bit word 묶음 등 별도 구조는 줄바꿈에 맡기지 않고 본문 등에 명시한다.

## Bit Numbering And Byte Order

비트 위치만으로 전송 비트 순서·byte order·MSB/LSB 규칙을 단정하지 않는다.

- Endianness·비트 번호 규칙·직렬화 순서가 핵심이면 별도 설명·표에 명시한다.
- 원문 근거 없이 `bit 0`을 첫 전송 비트나 최상위 비트로 보지 않는다.
- Multi-byte 필드의 byte order를 좌우 위치만으로 설명하지 않는다.

## Fixed Versus Variable Structure

Packet은 고정 범위로 읽히기 쉽다.

- 가변 payload·선택적 확장·TLV 반복·정렬/패딩으로 실행 중 offset이 바뀌면 범위를 고정하지 않는다.
- 일부 바이트만 보이면 `Payload Preview` 등을 필드 정의로 오해하지 않게 본문에 발췌임을 밝힌다.
- 조건부 필드를 항상 있는 것처럼 그리지 않는다. 조건이 핵심이면 표·Flowchart 등으로 포함 규칙도 설명한다.

## Renderer-Sensitive Review

문법과 **비트 배치의 정확성**을 따로 검증한다.

1. 첫 필드부터 마지막 고정 필드까지 원문과 비트 범위 일치 여부
2. 양 끝을 포함한 각 범위의 폭 재계산
3. 명시적 범위와 `+N` 혼용 시 다음 시작 비트의 별도 재계산
4. 공백·중복·예약 비트·패딩의 원문 근거
5. 가변 길이 필드를 고정 폭으로 오인할 여지
6. 문법으로 드러나지 않는 단위·endianness·비트 번호 규칙의 보존 여부
7. 줄바꿈을 프로토콜 경계로 오인할 여지
8. 발췌 구간 번호 변경 여부와 미리 보기를 전체로 오인할 여지
9. 긴 패킷이 읽기 어려울 때 필드 의미를 유지할 헤더·하위 구조별 분할이나 표 검토

파싱을 위해 명세에 없는 정보를 넣지 않는다. 원문 구조를 보존할 표현을 쓴다.

## Portable Fallback

Packet 미지원 시 **절대 비트 범위·폭·필드명·단위·고정/가변 여부**를 담은 표를 쓴다. 비트 번호나 byte order가 중요하면 해당 규칙도 적는다.
