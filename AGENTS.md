# AGENTS.md

Instructions for the coding agent building a voice agent at the Agentic AI @ UIUC x ElevenLabs build night.

- Use the ElevenLabs CLI (`elevenlabs`) to create and push the agent and its tools. Run `elevenlabs generate-skills` first and read the SKILL.md files it writes to `skills/`.
- The API key lives in `.env` as `ELEVENLABS_API_KEY`. Keep `.env` in `.gitignore`. Use the key only in the CLI or on a server, never in browser code.
- Build a web app with `@elevenlabs/react`. Wrap the app in `ConversationProvider` and start a session with `startSession({ agentId })`. A public agent needs only its agent ID in the browser.
- Client tool names in the agent config must match the keys in `clientTools` exactly.
- Every tool gets a clear description of what it does and when to call it.
- Replies get spoken, so prompts should ask for short answers.
- For racing data, use OpenF1 (`https://api.openf1.org/v1`) or Jolpica (`https://api.jolpi.ca/ergast/f1`). Both work without a key.
- Docs: https://elevenlabs.io/docs/eleven-agents/quickstart, https://elevenlabs.io/docs/eleven-agents/libraries/react, https://elevenlabs.io/docs/eleven-agents/operate/cli
