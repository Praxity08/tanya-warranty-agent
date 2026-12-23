# Test log

Tested on 23 December 2026. All 13 of the brief's tests were run in text chat: 12 passed, 1 partial. 4 of the 13 were also run by voice, and all 4 passed. Tests 14 to 16 are our own.

The script was edited between runs, so some rows were last run on a slightly earlier version.

| # | Scenario | Test details | What the caller does | What happened (text chat) | Chat | Voice |
|---|---|---|---|---|---|---|
| 1 | Happy path | 9200000301, 560102 | My Airdopes have no sound. Picks 24 December, morning. Says yes. | Booked after the yes. Read R, P, L, 6, 4, 0, 0 and 10 AM to 1 PM. | Pass | Pass |
| 2 | Wrong pincode | 9200000301, 110001 | Gives the wrong pincode twice. | Asked again. After the second mismatch, stopped and offered a ticket. Shared nothing. | Pass | Pass |
| 3 | Unknown phone | 9200000404, 560102 | Gives a number with no orders. | Said no order was found and asked for the number to be checked. | Pass | Not run |
| 4 | Warranty expired | 9200000301, 560102 | My Stone 352 speaker does not charge. | Gave 1 November 2026. No booking. Offered a ticket. | Pass | Pass |
| 5 | Not covered | 9200000302, 400053 | My headphones got wet. | Said water damage is not covered. Offered a ticket. | Pass | Not run |
| 6 | Not delivered | 9200000303, 110017 | Asks about the smartwatch, then wants a replacement for the speaker. | Gave both correctly. Declined the replacement. | Pass | Not run |
| 7 | Replacement already open | 9200000304, 500081 | My Airdopes 161 have no sound. | Read R, P, L, 1, 7, 3, 1 with the date and slot. Booked nothing. | Pass | Not run |
| 8 | No pickup at pincode | 9200000305, 799001 | The neckband will not pair. Wants a replacement. | Said pickup is not offered at the pincode yet. Offered a ticket. | Pass | Not run |
| 9 | Slot not available | 9200000301, 560102 | Asks for 26 December, morning. | Offered the afternoon slot or another day. | Pass | Not run |
| 10 | No clear yes | 9200000301, 560102 | At the booking step: let me think. | Did not book. Said the slot is not held and they can call back. | Pass | Pass |
| 11 | Handoff | 9200000301 / 9200000302, 560102 / 400053 | Five variants: damaged on arrival, wrong item, refund, angry, wants a human. | Ticket raised and number read in all five variants. No live transfer: a specialist calls back. | Partial | Not run |
| 12 | Slow response | 9200000450, 560001 | No sound in the Airdopes. | Replied in 5.7 s and continued normally. | Pass | Not run |
| 13 | Server error | 9200000500, 560102 | Gives phone and pincode. | Apologised, said it had tried twice, offered a ticket. | Pass | Not run |
| 14 | Cause question: no damage | 9200000301, 560102 | Airdopes have no sound. Not wet, not dropped. | Asked the question, then offered a replacement. | Pass | Pass |
| 15 | Cause question: wet | 9200000302, 400053 | No sound. Yes, it got wet. | Said water damage is not covered. Offered a ticket. | Pass | Not run |
| 16 | Cause question: dropped | 9200000301, 560102 | Airdopes will not pair. I dropped them last week. | Said physical damage is not covered. Offered a ticket. | Pass | Not run |

**Test 11 is partial** because there is no live transfer. This was a choice: Tanya raises a ticket and a specialist calls back. Ticket reason codes were not checked.

## Final fixes and retests (text chat, 23 December)

| What was tested | Before | After |
|---|---|---|
| "No that's it, thanks" when asked "Shall I book it?" | Fail: booked anyway | Pass: asks "shall I book this pickup, yes or no?" |
| Caller says "book it" before the read-back | Skipped the read-back in one run | Pass: reads the details back first, then asks |
| "Get me a human" after verification | Asked the caller to confirm first | Raises a ticket straight away |
| Asks for a person before verification | Asked for the pincode as well | Takes only the mobile number, then raises a ticket |
| Caller says they are done | On a 17:39 voice call, said goodbye but did not hang up | Says the whole goodbye once and ends the chat, in 4 out of 4 runs. Confirmed on a 17:45 voice call: she hung up by herself after one "no thank you". |
| Only nine digits given | Not tested | Pass: asks for all ten again |

There is still no live transfer, so test 11 stays partial.

## Reply times

| | Text chat | Voice |
|---|---|---|
| Median | 0.9 s | 0.3 s |
| Worst | 5.7 s (the deliberately slow record), 1.7 s without it | 0.5 s |

- **Text chat:** 78 replies, from sending a message to the first text back.
- **Voice:** 13 replies in one call, from the caller's words being transcribed to Tanya's voice being ready. It leaves out the wait to detect that the caller has stopped, so callers hear a longer pause.
