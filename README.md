# Voice Agents Build Night

Agentic AI @ UIUC x ElevenLabs. Monday, November 30, 2026, 7 to 9 PM, Sunset Studio in the Siebel Center for Design.

Build a voice agent with ElevenLabs in one night. The theme is **driving and racing**: if your agent has anything to do with driving or racing, it fits.

## Links

- Slides as a PDF: [`slides/voice-agents-build-night.pdf`](slides/voice-agents-build-night.pdf)
- Slides as a PPTX: [`slides/Voice Agents Build Night.pptx`](slides/Voice%20Agents%20Build%20Night.pptx), so you can copy the prompt straight off the slide
- Submit on Devpost by 9:00 PM: [agentic-ai-elevenlabs-night.devpost.com](https://agentic-ai-elevenlabs-night.devpost.com)
- Notion page: [agenticai-uiuc.notion.site/427625ba5c868089b9d3c2eb0a889ed3](https://agenticai-uiuc.notion.site/427625ba5c868089b9d3c2eb0a889ed3)
- ElevenLabs Discord, for your free Creator month and #hackathon-support: [discord.gg/VnBvbbcdEC](https://discord.gg/VnBvbbcdEC)
- Event page: [luma.com/zwz1jk16](https://luma.com/zwz1jk16)

## Schedule

| When | What |
|-|-|
| 7:00 | Kickoff: ElevenLabs, the theme and prizes |
| 7:15 | Build, in teams of 1 to 4 |
| 9:00 | Submissions close on Devpost and voting opens |
| Fri, Dec 4, 9:00 PM CT | Voting closes |

## 1. Claim your free Creator month

1. Join the [ElevenLabs Discord](https://discord.gg/VnBvbbcdEC).
2. Finish onboarding and open #coupon-codes.
3. Click Start Redemption and pick our event.
4. Enter the email you used on Luma.
5. On the free plan, go to Subscription, pick Creator and apply the code.

Codes are tied to your Luma email. If the bot has trouble finding yours, ask in #hackathon-support.

## 2. Get an API key

Make one at [elevenlabs.io/app/settings/api-keys](https://elevenlabs.io/app/settings/api-keys).

## 3. Paste this into your coding agent

Claude Code, Cursor and Codex all work. Fill in your idea and your key.

```text
Please install the ElevenLabs CLI and run elevenlabs generate-skills so you know how to use it. Then build me a web app with an ElevenLabs voice agent that [your idea]. Use the ElevenLabs React SDK for the talk button.

Also put this in the .env: ELEVENLABS_API_KEY = [paste your key]
```

Keep `.env` in your `.gitignore` so the key stays off GitHub.

`generate-skills` writes a SKILL.md for each CLI command group into `skills/`, which teaches your coding agent the whole CLI. If the install step gives you trouble, install it yourself:

```bash
npm install -g @elevenlabs/cli          # macOS, Linux or Windows
brew install elevenlabs/tap/elevenlabs  # macOS or Linux
```

Want your agent to follow a few ElevenLabs basics? Clone this repo and build inside it. [AGENTS.md](AGENTS.md) is written for your coding agent.

## 4. Make it yours

Your coding agent writes the agent config, and you decide what goes in it.

- Prompt: who it is and how it talks. ElevenLabs has a [prompting guide](https://elevenlabs.io/docs/eleven-agents/best-practices/prompting-guide).
- First message: the first thing it says.
- Voice: pick one from the library, or describe one ("a calm race engineer on team radio") and [Voice Design](https://elevenlabs.io/docs/eleven-creative/voices/voice-design) makes it.
- Knowledge base: docs it can answer from, like a track guide. [Docs](https://elevenlabs.io/docs/eleven-agents/customization/knowledge-base).
- Tools: what it can do. [Client tools](https://elevenlabs.io/docs/eleven-agents/customization/tools/client-tools) run code in your app, like flashing a pit board. [Server tools](https://elevenlabs.io/docs/eleven-agents/customization/tools/server-tools) call an API.
- Sound effects: ElevenLabs makes an engine rev or a crowd roar from text ([docs](https://elevenlabs.io/docs/overview/capabilities/sound-effects)). Play them from a client tool.

Describe each tool clearly. The description is how the agent decides when to use it.

The code from the slides is in [`snippets/`](snippets), ready to copy:

| File | What it is |
|-|-|
| [`race_engineer.json`](snippets/race_engineer.json) | Example agent config (slide 9) |
| [`show_pit_board.tsx`](snippets/show_pit_board.tsx) | Client tool that updates your page (slide 10) |
| [`get_gaps.json`](snippets/get_gaps.json) | Server tool that calls OpenF1 (slide 10) |
| [`TalkButton.tsx`](snippets/TalkButton.tsx) | Talk button with the React SDK (slide 11) |

[PROMPTS.md](PROMPTS.md) has follow-up prompts for each of these.

## Free racing data

Both of these work without a key.

[OpenF1](https://openf1.org) has live timing, laps, gaps, pit stops and team radio mp3s. `session_key=latest` gets the most recent session, which right now is the Qatar GP race from November 29.

```text
https://api.openf1.org/v1/sessions?session_key=latest
https://api.openf1.org/v1/intervals?session_key=latest&driver_number=16
https://api.openf1.org/v1/team_radio?session_key=latest
```

[Jolpica F1](https://github.com/jolpica/jolpica-f1) has race results, standings and schedules going back to 1950.

```text
https://api.jolpi.ca/ergast/f1/current/last/results.json
https://api.jolpi.ca/ergast/f1/current/driverStandings.json
```

## Other ways to ship it

We recommend a web app tonight. If you want something else:

- Mobile: [React Native](https://elevenlabs.io/docs/eleven-agents/libraries/react-native), [Swift](https://elevenlabs.io/docs/eleven-agents/libraries/swift) and [Kotlin](https://elevenlabs.io/docs/eleven-agents/libraries/kotlin) SDKs.
- Website widget: one HTML tag. `elevenlabs agents widget embed <agent_id>` prints it for you.

## Rough plan

- 7:15: pick an idea, paste the prompt, say hi to it.
- Most of the night: prompt, voice, a tool or two. Try it out loud a lot.
- Around 8:40: screen record 1 to 2 minutes of it working.
- 9:00: submit on Devpost.

## Rules and submitting

- Teams of 1 to 4.
- Build it tonight. Templates and AI coding tools are fine.
- Use ElevenLabs and fit the theme.

Submit on [Devpost](https://agentic-ai-elevenlabs-night.devpost.com) by 9:00 PM, one entry per team, with:

- a 1 to 2 minute screen recording of it working
- the ElevenLabs features you used
- every teammate's Luma email, so the whole team gets prize codes

## Prizes and voting

Community voting on Devpost runs from 9 PM tonight until Friday, December 4 at 9:00 PM CT. Anyone with a Devpost account can vote, so share your project.

| Who | Prize |
|-|-|
| Everyone who builds | 1 month of ElevenLabs Creator ($22 value) |
| Most votes: Best Project Built with ElevenLabs | 3 months of ElevenLabs Scale for each person on the team ($897 value each) |
| Second most votes: Overall winner | 3 months of ElevenLabs Pro for each person on the team ($297 value each) |

One prize per team. Codes go to your Luma email, and we email the winners after voting closes.

## Getting help

- #hackathon-support on the [ElevenLabs Discord](https://discord.gg/VnBvbbcdEC). Their team answers questions during the event.
- The [ElevenLabs quickstart](https://elevenlabs.io/docs/eleven-agents/quickstart) and the [CLI docs](https://elevenlabs.io/docs/eleven-agents/operate/cli).
- Anyone from Agentic AI @ UIUC in the room.
- After the event, fill out the [ElevenLabs feedback form](https://forms.gle/gHs8mGFGSPt6Hrco9).

## The intro clip

[`assets/f1-intro-clip.m4a`](assets/f1-intro-clip.m4a) is the clip from the ElevenLabs slide. Every voice and sound in it was made with ElevenLabs: Eleven v4 voices with audio tags, plus sound effects.
