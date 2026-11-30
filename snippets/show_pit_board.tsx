// Client tool: the agent calls show_pit_board and your page updates.
// The name has to match the client tool in your agent config.
const conversation = useConversation({
  clientTools: {
    show_pit_board: ({ message }) => {
      setPitBoard(message);  // updates your page
      return "Shown";
    },
  },
});
