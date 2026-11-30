# Prompts

Paste these into your coding agent after the first prompt from the [README](README.md#3-paste-this-into-your-coding-agent) works and your agent is talking. Swap the bracketed parts for your own idea.

## Get it talking

```text
Please install the ElevenLabs CLI and run elevenlabs generate-skills so you know how to use it. Then build me a web app with an ElevenLabs voice agent that [your idea]. Use the ElevenLabs React SDK for the talk button.

Also put this in the .env: ELEVENLABS_API_KEY = [paste your key]
```

## Give it a personality

```text
Rewrite my agent's prompt so it acts like [a calm race engineer on team radio]. Keep every reply to one or two short sentences, since it gets spoken out loud. Set the first message to "[Radio check. How's the car feeling?]". Push the change with the ElevenLabs CLI.
```

## Design a voice

```text
Use ElevenLabs Voice Design to make a voice for my agent from this description: [a calm British race engineer, slightly muffled like team radio]. Save the voice, set it as my agent's voice and push the change.
```

## Add a client tool

```text
Add a client tool called show_pit_board that takes a message string and shows it big on the page. Add it to the agent config and to clientTools in the React SDK with the exact same name. Write a tool description that tells the agent when to use it.
```

## Add a server tool

```text
Add a webhook tool called get_gaps that calls GET https://api.openf1.org/v1/intervals?session_key=latest so my agent can tell me the gap to the leader for a driver number. Write a clear description so the agent knows when to call it, then push the agent.
```

## Add sound effects

```text
Use the ElevenLabs sound effects API to make three short clips: [an F1 engine revving, a pit stop wheel gun, a crowd cheering]. Save them as mp3s in public/sounds. Then add a client tool called play_sound that plays one of them by name.
```

## Give it something to read

```text
Add [this file / this URL] to my agent's knowledge base so it can answer questions about [the track, the car, the rules]. Push the change.
```

## Fix it

```text
My agent [connects but stays silent / disconnects right away / ignores my tool]. Check the mic permission, the agent ID, the browser console and the tool names in the agent config, then fix it.
```
