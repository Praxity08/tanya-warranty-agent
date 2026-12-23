# Pitch deck brief: boAt warranty replacement voice agent (10 slides)

**Instructions for the design**
- Audience: boAt's head of customer support. It is a sales pitch: show it works, show it is safe, show it pays.
- Keep this slide order. One main idea per slide, short text, large numbers.
- Every number must show its source next to it, or the word "estimate".
- Add this footer: "Case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by boAt."
- Do not use boAt's logo. Never put an API key anywhere in the deck.

## Slide 1: Title
- **Headline:** A faulty boAt product, replaced in one call
- **Subtitle:** Tanya, an AI voice agent for warranty replacements
- **Company:** boAt | **Use case:** inbound warranty replacement
- **[ADD: your full name] | [ADD: section]** | 23 December 2026

## Slide 2: The problem
- **Headline:** Every warranty call repeats the same four checks
- **Who calls:** a buyer whose earbuds, headphones, speaker or watch stopped working
- **Why:** no sound, not charging, not pairing, or fast battery drain
- **The four checks:** Who is calling? Which order? Is it covered? When can a courier collect it?

| Number | Value | Source |
|---|---|---|
| Units sold in India, FY2025 | Over 34 million | Business Today, citing the updated DRHP [1] |
| Warranty expense, FY2025 | ₹82.58 crore | Unlisted Zone [2] |
| Warranty expense, FY2026 | ₹57.50 crore | Unlisted Zone [2] |
| Warranty calls per month | About 28,300 | **Estimate:** 1% of 34 million units, divided by 12 |
| Human cost per call | ₹45 | **Estimate:** 5 minutes at ₹9 per minute [3] |
| Human cost per month | About ₹12.75 lakh | **Estimate:** 28,300 calls at ₹45 |
| Typical product price | About ₹700 to ₹1,900 | Sale prices of popular audio and watches on boAt's site [4] |

- **Takeaway:** on a product this affordable, the support call has to be cheap too.
- **Say aloud:** boAt does not publish its call volume, so 1% is our assumption. The pilot replaces it with the real number.

## Slide 3: Why voice AI, why now
- **Headline:** The checks are rules, so an agent can run them
- **What Tanya does in place of a human:**
  - Verifies the caller by mobile number and pincode
  - Finds the order and checks the warranty live
  - Offers real pickup slots and books the replacement
  - Raises a ticket when she cannot solve it
- **Why voice:** the caller explains the fault in their own words, in English or Hinglish, with no app or form
- **Why now:** the agent runs at about $0.04 a minute (Bolna's displayed rate), and it can answer at any hour
- **What stays human:** refunds, wrong items, products damaged on arrival, and upset callers

## Slide 4: Live demo
- **Headline:** Hear Tanya replace a pair of Airdopes
- **Live link:** https://tanya-working-call-page.vercel.app
- **Recording:** [ADD: 60-second recording of one full call]
- **Try it yourself:** mobile 9200000301, pincode 560102. Say "My Airdopes have no sound."
- **What you will hear:** details confirmed, warranty checked, slot chosen, and replacement number R P L 6 4 0 0

## Slide 5: Call flow
- **Headline:** One clear path, and a safe exit at every step
- **Build this as one diagram.**

**Happy path:**
Greeting > Mobile and pincode > Verify > Which product, what is wrong? > "Did it get wet or was it dropped?" > Check warranty > Offer pickup days, then times > Caller says a clear yes > Book > Read the RPL number > Goodbye

**Three edge cases, branching off:**
1. **Details do not match twice** > no order details shared > offer a ticket
2. **Expired, or water or physical damage** > explain why > no booking > offer a ticket
3. **System error** > retry once > offer a ticket

## Slide 6: Under the hood
- **Headline:** Six live tools, one conversation

| Layer | What we use |
|---|---|
| Platform | Bolna, with India routing |
| Speech to text (STT) | Deepgram nova-3 |
| Language model (LLM) | Gemma 4 26B, temperature 0.2 |
| Text to speech (TTS) | ElevenLabs Turbo v2.5, "Tripti - Calm and Clear" |
| API | Mock boAt REST API, JSON, key on every call |
| Handoff | Ticket with a summary, then a specialist calls back |

| Tool | Job |
|---|---|
| verify_customer | Confirms who is calling |
| get_order_status | Says where an order is |
| check_warranty | Says if a free replacement is possible |
| get_pickup_slots | Lists courier dates and times |
| book_replacement | Books, only after a clear yes |
| raise_ticket | Passes the case to a specialist |

## Slide 7: Proof
- **Headline:** 13 scenarios tested, 12 passed, 1 partial
- **Label clearly:** text-chat tests on 23 December 2026

| # | Test | Result |
|---|---|---|
| 1 | Happy path: booked, RPL 6400 | Pass |
| 2 | Wrong pincode: shares nothing | Pass |
| 3 | Unknown phone number | Pass |
| 4 | Warranty expired | Pass |
| 5 | Water damage | Pass |
| 6 | In transit, and cancelled | Pass |
| 7 | Replacement already open: RPL 1731 | Pass |
| 8 | No pickup at the pincode | Pass |
| 9 | Slot not available | Pass |
| 10 | "Let me think": nothing booked | Pass |
| 11 | Handoff: ticket raised, no live transfer | Partial |
| 12 | Slow system | Pass |
| 13 | Server error | Pass |

| Reply time | Text chat | Voice call |
|---|---|---|
| Median | 0.9 seconds | 0.3 seconds* |
| Worst | 5.7 seconds (the deliberately slow test record) | 0.5 seconds* |
| Worst, without the slow record | 1.7 seconds | Slow record not tested by voice |

- **Text chat:** 78 timed replies, from sending a message to the first text of the reply.
- ***Voice call:** 13 replies in one call (23 December, 13:10), from the caller's words being transcribed to Tanya's voice being ready. It leaves out the wait to detect that the caller has stopped speaking, so the pause a caller hears is longer.
- **Also passed by voice:** tests 1, 2, 4 and 10. The other nine were tested in text chat only.

## Slide 8: Business case
- **Headline:** About ₹2.4 lakh saved a month, on cautious numbers
- **Mark this whole slide "estimate".**

| Per call | Amount | How |
|---|---|---|
| Human only | ₹45.00 | 5 min at ₹9 [3] |
| Tanya | ₹18.60 | 5 min at $0.04, at ₹93 to the dollar [5] |
| Blended | ₹36.60 | Every call starts with Tanya; 40% also need a human |
| **Saving** | **₹8.40** | 19% per call |

- **Monthly saving:** about ₹2.38 lakh (28,333 calls at ₹8.40)
- **Payback:** about 2 months, on a one-time setup cost of ₹5 lakh (estimate)
- **Break-even:** Tanya must fully resolve **42%** of calls. Below that, she costs more than she saves.

**If the assumptions change:**

| Human cost per minute | 45% resolved | 60% resolved |
|---|---|---|
| ₹8 | Loses ₹0.17 lakh a month | Saves ₹1.53 lakh |
| **₹9 (our case)** | Saves ₹0.47 lakh | **Saves ₹2.38 lakh** |
| ₹20 | Saves ₹7.48 lakh | Saves ₹11.73 lakh |

- **Why ₹8 to ₹20:** that is a published range for a fully loaded human agent in India [6]. We used the low end on purpose.
- **Why 60%:** one vendor guide calls 45% to 60% "acceptable" and above 65% "good" [7].

## Slide 9: Risks and guardrails
- **Headline:** Three things that could go wrong, and what stops them

| Risk | What Tanya does |
|---|---|
| **Sharing details with the wrong person** | Shares nothing until mobile and pincode match. Stops after two failed tries. |
| **Booking without consent, or inventing facts** | Reads the booking back and needs a clear yes. Uses only dates, slots and numbers from the system. |
| **Leaving a caller stuck** | Retries a failed system once, then offers a ticket. If the ticket fails too, promises a callback and flags it for the team. |

- **Known limit, say it openly:** she relies on the caller's word about water damage or drops. The courier or warehouse should inspect returned items.

## Slide 10: Pilot and ask
- **Headline:** Give us four weeks and one number to beat

| Week | What happens |
|---|---|
| 1 | Connect to a boAt test system. Staff make the test calls. |
| 2 | Take 5% of warranty calls. Review every call. |
| 3 | Move to 15%. Fix the top failure reasons. |
| 4 | Move to 25%. Compare with human agents and decide. |

- **The deciding metric:** share of calls fully resolved without a human
- **Go:** 60% or more, with zero bookings without a clear yes, and zero details shared before verification
- **Fix and extend by two weeks:** 42% to 59%
- **No-go:** below 42%, or any breach of the two safety rules
- **Our ask:** test-system access, one support lead for four weeks, 5% of warranty calls, and a named owner for callbacks
- **Closing line:** "If she does not beat 42%, you should not buy her. Let us find out."

*Traffic shares and thresholds are our proposal. 42% is the break-even from slide 8.*

## Sources (small text on slides 2 and 8, or a backup slide)
1. Business Today, 29 Oct 2025: https://www.businesstoday.in/markets/ipo-corner/story/boat-parent-imagine-marketing-files-updated-drhp-for-rs-1500-crore-ipo-check-details-500014-2025-10-29
2. Unlisted Zone: https://unlistedzone.com/boat-profit-jump-valuation-crash
3. Caller Digital, ₹9 per human talk-minute for a 20-seat centre: https://caller.digital/blog/ccaas-pricing-india-per-agent-vs-pay-as-you-go-2026
4. boAt store listings: https://boat-lifestyle.com/
5. USD to INR, December 2026 average 92.86: https://www.poundsterlinglive.com/data/currencies/usd-pairs/USDINR-exchange-rate/history/2026
6. Awaaz AI, ₹8 to ₹20 per minute: https://www.awaaz.ai/blog/call-center-cost-per-minute-calculation-india-guide
7. Caller Digital, resolution benchmarks: https://caller.digital/blog/ai-call-assistant-india-2026

*Sources 3, 6 and 7 sell voice AI, so they have a reason to make human calls look expensive. Say so if asked.*

