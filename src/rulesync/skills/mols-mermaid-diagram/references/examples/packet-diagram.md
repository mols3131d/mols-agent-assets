# Packet Diagram

> `packet` 현재 syntax와 feature 지원은 target renderer와 Mermaid 공식 문서에서 확인한다.

Network packet, binary header 등 **fixed contiguous bit layout**의 field boundary 설명에 `packet`을 사용한다. Bit index와 width는 protocol fact이므로 source보다 정밀하게 만들거나 미관상 재배치하지 않는다.

Variable-length structure, conditional field presence, recursive payload, arbitrary offset dependency가 핵심이면 Packet diagram 하나로 억지로 평탄화하지 않는다. Table, state/flow 설명, protocol spec excerpt가 더 정확할 수 있다.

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

Range 시작·끝은 inclusive bit position이다. `0-3`은 4 bits다. Unit이 bytes, words, seconds 등 별도 의미를 가지면 field label이나 주변 prose에 source unit을 보존한다.

## Contiguity Is Part Of The Model

현재 Packet grammar는 bit stream을 처음부터 **연속된 field**로 구성한다. Gap이나 overlap을 layout 여백으로 두지 않는다.

- Explicit range 사용 시 다음 field가 이전 field 직후 bit에서 시작하는지 계산한다.
- `+N`은 이전 field 끝 다음 bit에서 N bits를 연속 배치하는 shorthand다. Width가 source-backed일 때만 사용한다.
- Source가 gap을 reserved/unused bits로 정의할 때만 `Reserved` 같은 explicit field로 표현한다.
- Source excerpt가 bit 64부터 시작해도 실제 offset을 `0`으로 renumber하지 않는다. Relative-offset diagram으로 재정의하면 scope를 명시하고 absolute protocol offset으로 오해되지 않게 한다.
- Source gap 의미가 불명확하면 parser 때문에 reserved field를 발명하지 않는다. Table/spec excerpt fallback을 사용한다.

Mermaid parser는 contiguity, decreasing range, zero-width count 등 일부 오류를 잡아도 source spec과의 일치까지 검증하지 않는다.

## Advanced: Fixed Header, Variable Payload Boundary

아래 예제는 source protocol이 128-bit fixed header를 정의하고 `112–119`를 reserved bits로 명시한다고 가정한다.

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

Payload가 bit 128 이후 시작해도 length가 runtime value면 임의로 고정 width field처럼 그리지 않는다. `Payload Length`가 variable payload 실제 size를 결정하고 diagram은 fixed header boundary까지만 보여준다고 설명한다.

## Row Wrapping Is Presentation

Renderer는 긴 field를 여러 visual row로 나눌 수 있다. Row boundary를 넘어 분할돼 보여도 protocol field는 하나다.

- Visual row break를 byte, word, checksum, protocol layer boundary로 해석하지 않는다.
- Width 축소를 위해 field range를 임의 분할하거나 label을 다른 field처럼 복제하지 않는다.
- Protocol에 32-bit word grouping 등 별도 구조가 있으면 의미를 주변 prose나 별도 representation에 명시하고 renderer row wrap에 맡기지 않는다.

## Bit Numbering And Byte Order

Packet syntax의 bit position만으로 wire-level bit order, byte order, MSB/LSB convention을 완전히 설명할 수 있다고 가정하지 않는다.

- Endianness, bit numbering convention, serialization order가 핵심이면 diagram 밖 protocol note/table에 명시한다.
- `bit 0`이 최초 전송 bit인지, most-significant bit인지 source 없이 추론하지 않는다.
- Multi-byte field의 byte order를 rectangle 좌우 위치만으로 설명하지 않는다.

## Fixed Versus Variable Structure

Packet diagram은 fixed range를 강하게 암시한다.

- Variable-length payload, optional extension, TLV 반복, alignment/padding rule 등으로 runtime에 offset이 변하면 단일 fixed range로 고정하지 않는다.
- 일부 bytes만 예시로 보여주면 `Payload Preview` 같은 label이 실제 field 정의로 오해되지 않도록 주변 prose에 sample/excerpt임을 명시한다.
- Conditional field를 항상 존재하는 block처럼 그리지 않는다. Condition이 핵심이면 table/Flowchart 등으로 presence rule도 설명한다.

## Renderer-Sensitive Review

Packet Diagram의 syntax validity와 **bit-layout integrity**를 따로 검증한다.

1. 첫 field부터 마지막 fixed field까지 bit range가 source와 정확히 일치하는가.
2. 모든 range를 inclusive로 보고 width를 재계산했는가.
3. Explicit range와 `+N` 혼용 시 다음 start bit를 독립적으로 재계산했는가.
4. Gap, overlap, reserved bits, padding을 source 없이 발명하지 않았는가.
5. Variable-length field를 fixed-size rectangle로 오해시키지 않았는가.
6. Unit, endianness, bit-numbering convention 등 syntax가 표현하지 않는 protocol fact를 별도 보존했는가.
7. Renderer의 visual row wrap을 실제 protocol boundary로 오해시키지 않았는가.
8. Excerpt를 renumber하거나 preview range를 full packet layout처럼 제시하지 않았는가.
9. 긴 packet을 읽기 어려우면 field semantics 변경 대신 header/substructure별 split이나 table을 검토했는가.

문제가 있어도 parser 통과를 위해 protocol fact를 추가하지 않는다. Source layout을 보존하는 representation으로 전환한다.

## Portable Fallback

Target renderer가 Packet diagram을 지원하지 않으면 **absolute bit range, width, field name, unit과 fixed/variable 여부**를 보존하는 table로 전환한다. Bit numbering이나 byte order가 중요하면 fallback table에 해당 convention도 적는다.
