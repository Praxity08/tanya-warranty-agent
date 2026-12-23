# Design brief: "Talk to Tanya" call page

## What this is
A single web page where someone starts a live voice call with Tanya, an AI agent that handles warranty replacements. The page already works. This is a visual redesign: keep the content and the behaviour, and change how it looks.

## Who uses it
A grader at Mesa School, opening the link once, on a laptop or a phone. They have never seen the agent. Within five seconds they should know what to press and what to say.

## What matters most, in order
1. The **Start call** button. It is the clear focus of the page.
2. The **test mobile number and pincode**. The caller reads these aloud during the call, so they must stay visible and easy to read while the call is live.
3. The **live transcript**, which fills up as they talk.
4. The list of things to try.

## Look and feel
- Warm, calm and trustworthy, like good customer support. Tanya's voice is warm and calm too.
- It should feel like a phone call, not a chatbot or a software dashboard.
- One main idea, large type, plenty of space. Avoid purple gradients, glowing orbs and robot pictures.
- The current version uses deep green, pale green-grey and amber. Keep these or propose something better.
- **Do not use boAt's logo, colours, product photos or website style.** The page must not look like an official boAt page.
- Do not show a photo of a person as Tanya. She is an AI, and the page should say so.

## Layout
- **Laptop (1200 px and wider):** the call panel and the test details side by side, both visible without scrolling.
- **Phone (390 px):** one column. Heading, call panel, test details, things to try, footer. The mobile number must stay on one line.

## Exact content

**Heading:** Talk to Tanya about a faulty product

**Intro:** Tanya is an AI voice agent that checks a warranty and books a replacement pickup in one call. Press the button, allow your microphone, and speak as a customer would.

**Call panel**
- Name: Tanya
- Status line (changes, see below)
- Call timer: 0:00
- Sound bars that move when Tanya speaks
- Buttons: Start call, Mute
- One line for messages and errors
- Live transcript, with lines labelled "Tanya" and "You"

**Use these test details**
- Mobile number: 92000 00301
- Pincode: 560102
- Hint: Say the digits one at a time. This is a made-up customer.

**What to try**
1. **Book a replacement:** "My Airdopes have no sound." They were not wet or dropped. Choose Thursday morning.
2. **Ask about an expired warranty:** "My Stone 352 speaker does not charge."
3. **Hesitate at the end:** When she asks to book, say "Let me think." She should not book it.
4. **Give the wrong pincode:** Say 110001. She should ask again and share no order details.

**Footer (keep word for word):** Case study for Mesa School. Mock API and mock data. Not affiliated with or endorsed by boAt. Calls are recorded and transcribed for testing, so please don't share real personal details.

## Screens to design

| State | Status line | Main button | Mute button | Other |
|---|---|---|---|---|
| Ready | Ready to take your call | Start call | Hidden | Timer 0:00, bars flat, transcript empty |
| Connecting | Connecting | Start call, disabled | Hidden | |
| On the call | On the call | End call, in a clearly different colour | Mute | Timer running, bars moving, transcript filling |
| Muted | On the call | End call | Unmute | |
| Ended | Call ended | Start call | Hidden | Transcript stays on screen |
| Error | Ready to take your call | Start call | Hidden | Message shown, for example the one below |

**Example error:** Your microphone is blocked. Allow it in your browser's address bar, then start again.

**Sample transcript for the "On the call" screen**
- Tanya: Hello, welcome to boAt support. I'm Tanya, your AI assistant. To get started, could you tell me your registered mobile number?
- You: nine two zero zero zero zero zero three zero one
- Tanya: And could you please tell me your delivery pincode?

If time is short, design these three first: **Ready** and **On the call** on a laptop, and **On the call** on a phone.

## Accessibility
- Text at least 16 px, and 14 px for the footer. Buttons at least 48 px tall.
- Strong contrast between text and background, and a visible outline on the focused button.
- Never show a state by colour alone. The words must change too.
- Sound bars stay still for people who turn off animations.

## Technical rules, so the call keeps working
Please deliver **one self-contained HTML file** with plain CSS and no framework. The calling code finds parts of the page by ID, so keep these exactly:

| ID or class | Element | Used for |
|---|---|---|
| `call` | button | Start and end the call. Gets the class `live` during a call. |
| `mute` | button | Mute and unmute. Uses the `hidden` attribute when not on a call. |
| `state` | text element | Status line |
| `time` | text element | Call timer |
| `msg` | text element | Errors and messages |
| `log` | `ul` | Transcript. Each line is added as `li` with the class `user` or `assistant`, holding a `b` label and then the text. |
| `bars` (class) | container with nine `i` elements | Sound bars. The code sets each one's height, from 10 to 88 px. |

- Style `#log li.user` and `#log li.assistant`, because those lines are added while the call runs.
- `hidden` must really hide the Mute button, so do not override it with a `display` style.
- Do not write calling code, and do not add a key, a form, sign-in, analytics or tracking.
