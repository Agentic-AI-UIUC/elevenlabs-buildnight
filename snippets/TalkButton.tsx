import {
  ConversationProvider,
  useConversationControls,
} from "@elevenlabs/react";

function TalkButton() {
  const { startSession } = useConversationControls();
  return (
    <button onClick={() => startSession({ agentId: "agent_..." })}>
      Talk to my agent
    </button>
  );
}

export default function App() {
  return (
    <ConversationProvider>
      <TalkButton />
    </ConversationProvider>
  );
}
