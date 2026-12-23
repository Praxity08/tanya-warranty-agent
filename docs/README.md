# Tanya: boAt warranty replacement voice agent

**One-pager** | Parth Chitkara, Mesa School | 23 December 2026

**A faulty boAt product, replaced in one call.** Tanya is an AI voice agent who verifies the caller, checks the warranty and books a replacement pickup. When she cannot solve something, she raises a ticket and a specialist calls back.

**Talk to Tanya:** https://tanya-working-call-page.vercel.app

## Files

| What | File |
|---|---|
| Prompt | [tanya-system-prompt.md](tanya-system-prompt.md) |
| Tool JSON | [boat-tools.json](boat-tools.json) (six tools, API key removed on purpose) |
| Test log | [test-log.md](test-log.md), also as [eval-set.xlsx](eval-set.xlsx) |
| One-pager as a PDF | [Tanya-one-pager.pdf](Tanya-one-pager.pdf) |

## The problem

Every warranty call repeats the same four checks: who is calling, which order, is it covered, and when can a courier collect it. At an estimated 5 minutes and ₹9 a minute, a human handles each call for about ₹45.

## How a call works

Greeting > mobile and pincode, read back > verify > which product and what is wrong > was it wet or dropped > check warranty > offer pickup days and times > clear yes > book > read the replacement number > goodbye

## Safeguards

- **Privacy:** shares no order details until the mobile number and pincode match. After two failed tries, she offers a ticket.
- **Consent:** reads the booking back and needs a clear yes before booking.
- **Facts:** gives only dates, slots and numbers that come from the system.
- **Failures:** retries a failed system once, then offers a ticket.

## Results

| | Text chat | Voice |
|---|---|---|
| Brief's 13 tests | 13 run: 12 passed, 1 partial | 4 run: all 4 passed |
| Median reply | 0.9 s | 0.3 s* |
| Worst reply | 5.7 s (the deliberately slow record) | 0.5 s* |

*13 replies in one call, from the caller's words being transcribed to Tanya's voice being ready. Callers hear a longer pause, because this leaves out the wait to detect that they have stopped speaking.

**The partial result:** there is no live transfer. This was a choice: a specialist calls back instead.

## Business case (estimate)

| | |
|---|---|
| Cost per call | ₹45.00 human only, ₹36.60 with Tanya answering first |
| Saving | About ₹2.38 lakh a month, at about 28,300 calls |
| Assumes | Tanya fully resolves 60% of calls. Break-even is 42%. |

boAt does not publish its call volume, so these figures are our assumptions. Workings and sources are in the [deck brief](pitch-deck-brief.md).

## Setup

Bolna agent `e91831d0-bec3-4369-b7c9-e0ac15f0b7e6`. Speech to text: Deepgram nova-3. Language model: Gemma 4 26B. Voice: ElevenLabs Turbo v2.5. Displayed cost: about $0.04 a minute.

---

Case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by boAt.
